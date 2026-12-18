import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { byId, chapters, modules } from './data/story'
import { CaseStudy, Recruiter } from './components/Work'
import { Story } from './components/Story'
import { Icon } from './components/ui/Icon'

const destinations = {
  home: 'Home',
  about: 'About',
  projects: 'Projects',
  experience: 'Experience',
  contact: 'Contact',
}
const readRoute = () => ({ path: location.hash.slice(1) || 'home', ...history.state })
const motion = matchMedia('(prefers-reduced-motion: reduce)')

function Header({ reading, active, still, toggle }) {
  const [menu, setMenu] = useState(false)
  const trigger = useRef(null)
  return (
    <header
      className={reading ? 'reading' : ''}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenu(false)
          trigger.current.focus()
        }
      }}
      onClick={(event) => {
        if (event.target.closest('a')) setMenu(false)
      }}
    >
      <a className="brand" href="#home">
        CG<span>.</span>
      </a>
      <nav aria-label="Main" id="nav" className={menu ? 'open' : ''}>
        {Object.entries(destinations).map(([id, label]) => (
          <a href={'#' + id} key={id} aria-current={active === id ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a className="outline" href={reading ? '#home' : '#recruiter'}>
          {reading ? 'Story Mode' : 'Recruiter Mode'}
          <Icon name="diagonal" />
        </a>
        {!reading && (
          <button
            className="round motion"
            onClick={toggle}
            aria-label={still ? 'Enable motion' : 'Reduce motion'}
            title={still ? 'Enable motion' : 'Reduce motion'}
          >
            <Icon name={still ? 'play' : 'pause'} size={19} />
          </button>
        )}
        <button
          className="menu round"
          ref={trigger}
          onClick={() => setMenu(!menu)}
          aria-label="Navigation menu"
          aria-expanded={menu}
          aria-controls="nav"
        >
          <Icon name={menu ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  )
}

function App() {
  const [route, setRoute] = useState(readRoute)
  const [still, setStill] = useState(() => motion.matches || localStorage.getItem('built-motion') === 'off')
  const [active, setActive] = useState(route.path)
  const reading = !chapters.some((ch) => ch.id === route.path)
  const destination = useRef({ y: route.y, instant: true })
  const restore = useRef()
  const [navigation, setNavigation] = useState(0)
  const part = modules[route.part] ? route.part : null
  const project = byId[route.project]

  useEffect(() => {
    const old = history.scrollRestoration
    history.scrollRestoration = 'manual'
    function back() {
      const next = readRoute()
      destination.current = { y: next.y, instant: true }
      setRoute(next)
      setNavigation((n) => n + 1)
    }
    function save() {
      history.replaceState({ ...history.state, y: scrollY }, '')
    }
    function change() {
      setStill(motion.matches || localStorage.getItem('built-motion') === 'off')
    }
    window.addEventListener('popstate', back)
    window.addEventListener('pagehide', save)
    motion.addEventListener('change', change)
    return () => {
      history.scrollRestoration = old
      window.removeEventListener('popstate', back)
      window.removeEventListener('pagehide', save)
      motion.removeEventListener('change', change)
    }
  }, [])

  useLayoutEffect(() => {
    const { y, instant } = destination.current
    const target = reading ? document.getElementById(route.path) : document.getElementById('story')
    const chapter = chapters.find((ch) => ch.id === route.path)
    const top = reading
      ? (target?.offsetTop || 0) - 100
      : chapter.seek * (target.offsetHeight - innerHeight)
    window.scrollTo({ top: y ?? top, behavior: instant || still ? 'instant' : 'smooth' })
    if (!project && !part) {
      if (restore.current?.isConnected) restore.current.focus({ preventScroll: true })
      else if (navigation && target) {
        const heading = target.querySelector('h1,h2') || target
        heading.tabIndex = -1
        heading.focus({ preventScroll: true })
      }
      restore.current = null
    }
    // Navigation owns scroll restoration. Opening a dialog or toggling motion must not seek.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation])

  useEffect(() => {
    if (!reading) return
    const sections = [...document.querySelectorAll('.resume section')]
    function sync() {
      const current = sections.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.42).at(-1)
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? 'contact'
          : current?.id || 'about',
      )
    }
    sync()
    addEventListener('scroll', sync)
    return () => removeEventListener('scroll', sync)
  }, [reading])

  function navigate(event) {
    const link = event.target.closest('a[href^="#"]')
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return
    event.preventDefault()
    history.replaceState({ ...history.state, y: scrollY }, '')
    history.pushState({}, '', link.hash)
    restore.current = null
    const enteringStory = chapters.some((ch) => '#' + ch.id === link.hash)
    destination.current = { instant: reading === enteringStory }
    setRoute(readRoute())
    setNavigation((n) => n + 1)
  }
  function select(id, scrolling = false) {
    if (!id) {
      if (!part) return
      if (scrolling) {
        history.replaceState({ y: scrollY }, '')
        restore.current = null
      } else return history.back()
    } else {
      restore.current =
        document.querySelector('.show-details') || document.querySelector('[data-hotspot="' + id + '"]')
      if (!part) history.replaceState({ y: scrollY }, '')
      history[part ? 'replaceState' : 'pushState']({ part: id, y: scrollY }, '')
    }
    setRoute(readRoute())
  }
  function open(id) {
    history.replaceState({ ...history.state, y: scrollY }, '')
    history.pushState({ ...history.state, project: id }, '')
    setRoute(readRoute())
  }
  function toggle() {
    localStorage.setItem('built-motion', still ? 'on' : 'off')
    setStill(!still)
  }
  return (
    <div onClick={navigate} data-still={still}>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header reading={reading} active={reading ? active : 'home'} still={still} toggle={toggle} />
      {reading ? (
        <Recruiter open={open} />
      ) : (
        <Story still={still} part={part} select={select} open={open} />
      )}
      {project && <CaseStudy project={project} close={() => history.back()} />}
    </div>
  )
}
export default App
