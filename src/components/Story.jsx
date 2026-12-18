import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects, stackGroups } from '../data/portfolioData'
import { experience } from '../data/experience'
import { byId, chapters, modules } from '../data/story'
import { Icon } from './ui/Icon'
import { Arrow } from './ui/Arrow'
import { Artwork, Details, Actions } from './Work'

const previews = [
  ['Head', -0.19, 0.048],
  ['Arm_L', 0.082, -0.155],
  ['Arm_R', -0.006, 0.216],
  ['Leg_L', 0.163, 0.03],
]
const stats = [
  [projects.length, 'Real Projects'],
  [experience.length, 'Roles'],
  [stackGroups.slice(0, 3).flatMap((g) => g.items).length, 'Technologies'],
]

function Environment() {
  return (
    <svg className="waves" viewBox="0 0 1024 510" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ice" x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#bab7ee" stopOpacity=".23" />
          <stop offset=".86" stopColor="#d0e4f8" />
          <stop offset="1" stopColor="#f8ffff" />
        </linearGradient>
        <linearGradient id="silk" x1=".5" x2=".48" y1="1" y2="0">
          <stop stopColor="#c8ccec" />
          <stop offset=".7" stopColor="#ebeafc" />
          <stop offset="1" stopColor="#f9fbff" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ice)"
        d="M0 405C158 471 163 536 281 501S417 511 549 503C684 448 800 535 897 394C947 323 952 285 1024 248V510H0Z"
      />
      <path
        fill="url(#silk)"
        stroke="#ffffffc4"
        d="M-3 475C198 525 220 465 317 456S452 510 501 508S645 462 754 485S924 420 1027 403V520H-3Z"
      />
    </svg>
  )
}

function chapterLabel(chapter) {
  return modules[chapter.joint]?.title || chapter.label
}

function Introduction({ chapter, index, open, select }) {
  const hero = chapter.id === 'home'
  const final = chapter.id === 'activation'
  const info = modules[chapter.joint]
  const project = byId[info?.projects?.[0]]
  return (
    <section key={chapter.id} className="intro" aria-labelledby="chapter-heading">
      <div className="eyebrow">
        {hero ? 'Personal Portfolio' : '0' + (index + 1) + ' / ' + (info?.label || chapter.label)}
      </div>
      <h1 aria-live="polite" id="chapter-heading" tabIndex={-1}>
        {hero ? (
          <>
            Every project <br />
            built a{' '}
          </>
        ) : final ? (
          <>
            Built for <br />
            what’s{' '}
          </>
        ) : (
          chapter.title
        )}
        <span>{chapter.accent}</span>
      </h1>
      <p>{info?.practice || chapter.copy}</p>
      {hero ? (
        <>
          <div className="actions">
            <a className="primary" href={'#' + chapters[1].id}>
              Start the Assembly <Arrow size={18} />
            </a>
            <a className="outline" href="#projects">
              View Projects <Icon name="play" size={18} />
            </a>
          </div>
          <dl>
            {stats.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : final ? (
        <Actions />
      ) : (
        <>
          {info.skills && (
            <ul>
              {info.skills.slice(0, 3).map((skill) => (
                <li key={skill}>
                  <Icon name="check" size={20} />
                  {skill}
                </li>
              ))}
            </ul>
          )}
          {project ? (
            <button className="primary explore" onClick={() => open(project.id)}>
              Explore {project.title} <Arrow />
            </button>
          ) : (
            <a className="primary explore" href={info.link}>
              {info.action} <Arrow />
            </a>
          )}
          <button className="primary show-details" onClick={() => select(chapter.joint)}>
            {project && (
              <span className="mini" aria-hidden="true">
                <Artwork project={project} info={info} />
              </span>
            )}
            {info.title} <Arrow />
          </button>
        </>
      )}
    </section>
  )
}

function Scene({ canvas, state, part, select, ready }) {
  return (
    <div className="viewport" data-status={ready}>
      <div className="floor" />
      <div className="shadows" aria-hidden="true" />
      <canvas ref={canvas} aria-hidden="true" />
      {ready !== 'ready' && (
        <div className="poster">
          <img alt="Christian’s assembled character in a white ceramic suit" src="/models/portrait.webp" />
          {ready === 'loading' ? (
            <small role="status">Loading character…</small>
          ) : (
            <a href="#recruiter">
              View full portfolio <Arrow />
            </a>
          )}
        </div>
      )}
      {previews.map(([joint, x, y]) => {
        const info = modules[joint]
        const project = byId[info.projects[0]]
        return (
          <div
            className="preview"
            key={joint}
            data-joint={joint}
            data-dx={x}
            data-dy={y}
            aria-hidden="true"
          >
            <strong>
              <Icon name={info.icon} size={19} />
              {info.tools ? info.short || info.title : project.title}
            </strong>
            <Artwork project={project} info={info} />
          </div>
        )
      })}
      <div className="hotspots" role="group" aria-label="Explore by body part">
        <svg className="threads" aria-hidden="true">
          <defs>
            <marker
              id="joint-tip"
              markerUnits="userSpaceOnUse"
              markerWidth="10"
              markerHeight="10"
              refX="5"
              refY="5"
            >
              <circle cx="5" cy="5" r="2.5" />
            </marker>
          </defs>
          {Object.keys(modules).map((id) => (
            <path key={id} data-thread={id} markerEnd="url(#joint-tip)" />
          ))}
        </svg>
        {Object.entries(modules).map(([id, info]) => (
          <button
            key={id}
            data-hotspot={id}
            data-joint={id}
            aria-pressed={part === id}
            onPointerEnter={() => (state.current.hover = id)}
            onPointerLeave={() => (state.current.hover = null)}
            onFocus={() => (state.current.hover = id)}
            onBlur={() => (state.current.hover = null)}
            onClick={() => select(id)}
          >
            <Icon name={info.icon} size={23} />
            <span>
              {info.label}
              <small>{info.short || info.title}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Story({ still, part, select, open }) {
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState('loading')
  const story = useRef(null)
  const canvas = useRef(null)
  const state = useRef({ progress: 0 })
  const chapter = chapters[index]
  const nextChapter = chapters[index + 1]
  const detail = chapter.joint || part

  useLayoutEffect(() => {
    Object.assign(state.current, {
      still,
      selected: part,
      select,
      joint: chapter.joint,
      at: chapter.at,
      settleAt: chapter.at + (chapter.seek - chapter.at) * 0.8,
      feature: story.current.querySelector('.feature'),
    })
  })
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const runtime = state.current
    runtime.fallback = () => {
      if (signal.aborted) return
      controller.abort()
      setReady('fallback')
    }
    import('../scene/portfolio')
      .then(({ mountScene }) => {
        if (!signal.aborted) return mountScene(canvas.current, runtime, signal)
      })
      .then(() => {
        if (!signal.aborted) setReady('ready')
      })
      .catch(runtime.fallback)
    return () => controller.abort()
  }, [])
  useEffect(() => {
    let current
    let range = story.current.offsetHeight - innerHeight
    function resize() {
      const next = story.current.offsetHeight - innerHeight
      if (range !== next) scrollTo(0, (scrollY * next) / range)
      range = next
      sync()
    }
    function sync() {
      const t = Math.min(1, Math.max(0, scrollY / range))
      const next = chapters.findLastIndex((c) => c.at <= t)
      const runtime = state.current
      runtime.progress = !still
        ? t
        : chapters[next].joint
          ? chapters[next + 1].at - 0.001
          : chapters[next].seek
      if (runtime.selected && current !== undefined && next !== current) runtime.select(null, true)
      current = next
      setIndex(next)
    }
    sync()
    addEventListener('scroll', sync)
    addEventListener('resize', resize)
    return () => {
      removeEventListener('scroll', sync)
      removeEventListener('resize', resize)
    }
  }, [still])
  useEffect(() => {
    if (!part) return
    function escape(e) {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) select(null)
    }
    addEventListener('keydown', escape)
    return () => removeEventListener('keydown', escape)
  }, [part, select])
  return (
    <main id="story" ref={story}>
      <div className="stage" data-stage={chapter.id} data-selected={!!part}>
        <Environment />
        <Scene canvas={canvas} state={state} ready={ready} part={part} select={select} />
        <nav className="rail" aria-label="Assembly chapters">
          {chapters.map((c, i) => (
            <a
              key={c.id}
              href={'#' + c.id}
              aria-current={i === index ? 'step' : undefined}
              aria-label={'0' + (i + 1) + ' ' + chapterLabel(c)}
            >
              <span /> <b>0{i + 1}</b>
            </a>
          ))}
        </nav>
        <Introduction chapter={chapter} index={index} open={open} select={select} />
        {detail && (
          <Details key={detail} id={detail} close={part ? () => select(null) : null} open={open} />
        )}
        {nextChapter && (
          <a
            className="round next"
            href={'#' + nextChapter.id}
            aria-label={'Next chapter, ' + chapterLabel(nextChapter)}
          >
            <Icon name="down" size={22} />
          </a>
        )}
      </div>
    </main>
  )
}
