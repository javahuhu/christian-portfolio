import { useEffect, useRef, useState } from 'react'
import { experience, education } from '../data/experience'
import { profile, projects, stackGroups, additionalSkills } from '../data/portfolioData'
import { techLogos } from '../data/techLogos'
import { byId, cv, modules } from '../data/story'
import { Icon } from './ui/Icon'
import { Arrow } from './ui/Arrow'

export function Actions() {
  return (
    <div className="actions">
      <a className="primary" href="#contact">
        Get in Touch <Arrow />
      </a>
      <a className="outline" download href={cv}>
        <Arrow direction="down" />
        Download CV
      </a>
    </div>
  )
}

function Experience({ brief = false }) {
  return experience.map((job) => (
    <article className="job" key={job.company}>
      <small>{job.period}</small>
      <h3>{job.role}</h3>
      <p>
        {job.company} · {job.location}
      </p>
      {!brief &&
        job.groups.map((group) => (
          <div key={group.title}>
            <h4>{group.title}</h4>
            <ul>
              {group.responsibilities.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
    </article>
  ))
}

function Education() {
  return (
    <article className="job">
      <small>{education.date}</small>
      <h3>{education.degree}</h3>
      <p>{education.school}</p>
      <p>{education.honors}</p>
    </article>
  )
}

function Image({ src, alt }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className="unavailable">{alt} · Image unavailable</span>
  ) : (
    <img loading="lazy" src={src} alt={alt} onError={() => setFailed(true)} />
  )
}

export function Artwork({ project, info }) {
  if (project.id === 'businessware')
    return (
      <div
        className="diagram"
        aria-label={info?.tools ? info.title + ' tools' : 'Businessware technology stack'}
        role="img"
      >
        {(info?.tools || project.tags).map((tag) => (
          <div key={tag}>
            <img alt="" src={techLogos[tag.toLowerCase()]} />
            <strong>{tag}</strong>
          </div>
        ))}
        <small>{info?.tools ? 'Tools' : 'Technology stack'}</small>
      </div>
    )
  return (
    <div className={'art ' + project.id}>
      {project.id === 'petsymp' ? (
        [1, 0, 6].map((i) => <Image key={i} {...project.images[i]} />)
      ) : (
        <Image src={project.image} alt={project.imageAlt} />
      )}
    </div>
  )
}

function Project({ project, open, info }) {
  return (
    <article className="project">
      <div className="project-title">
        {project.id !== 'taskmaster' && <img src={techLogos[project.tags[0].toLowerCase()]} alt="" />}
        <div>
          <h3>{project.title}</h3>
          <p>{project.subtitle}</p>
        </div>
        <button aria-label={'Open ' + project.title + ' case study'} onClick={() => open(project.id)}>
          <Icon name="external" size={19} />
        </button>
      </div>
      <Artwork project={project} info={info} />
      <p>{project.story.summary}</p>
      {project.id === 'businessware' && (
        <ul className="contributions">
          {info.contributions.map((text) => (
            <li key={text}>
              <Icon name="check" />
              {text}
            </li>
          ))}
        </ul>
      )}
      <div className="actions">
        <button className="primary" onClick={() => open(project.id)}>
          View Case Study <Arrow />
        </button>
        <Repository project={project} />
      </div>
    </article>
  )
}

function Repository({ project }) {
  return (
    project.repositoryUrl && (
      <a className="outline" href={project.repositoryUrl} target="_blank" rel="noreferrer">
        GitHub <Icon name="external" />
      </a>
    )
  )
}

export function Details({ id, close, open }) {
  const info = modules[id]
  const [tab, setTab] = useState(0)
  const tabs = ['Projects', 'Skills', 'Approach']
  const panel = useRef(null)
  const selected = Boolean(close)
  useEffect(() => {
    if (selected) panel.current.focus({ preventScroll: true })
  }, [selected])
  function switchTab(e) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const index = e.key === 'Home' ? 0 : e.key === 'End' ? 2 : (tab + (e.key === 'ArrowRight' ? 1 : 2)) % 3
    setTab(index)
    e.currentTarget.children[index].focus()
  }
  return (
    <aside
      className={selected ? 'details panel' : 'details panel feature'}
      aria-labelledby="selected-title"
      ref={panel}
      tabIndex={-1}
    >
      <div className="panel-head">
        <div className="eyebrow">{info.label}</div>
        {selected && (
          <button className="close" onClick={close} aria-label="Close module">
            <Icon name="close" size={20} />
          </button>
        )}
        <h2 id="selected-title">{info.title}</h2>
        {info.projects && (
          <div className="tabs" role="tablist" aria-label="Module details" onKeyDown={switchTab}>
            {tabs.map((label, i) => (
              <button
                key={label}
                role="tab"
                id={'tab' + i}
                aria-controls="tab-body"
                tabIndex={tab === i ? 0 : -1}
                aria-selected={tab === i}
                onClick={() => setTab(i)}
              >
                {label}
                {i === 0 ? ' (' + info.projects.length + ')' : ''}
              </button>
            ))}
          </div>
        )}
      </div>
      {info.projects && (
        <div role="tabpanel" id="tab-body" tabIndex={0} aria-labelledby={'tab' + tab} key={tab}>
          {tab === 0 &&
            info.projects.map((key) => <Project key={key} project={byId[key]} open={open} info={info} />)}
          {tab === 1 && (
            <>
              <h3>{info.skills.join(' · ')}</h3>
              <p>{info.practice}</p>
            </>
          )}
          {tab === 2 && (
            <>
              <p>{info.approach}</p>
              <a href="#experience">
                View Experience <Arrow />
              </a>
            </>
          )}
        </div>
      )}
      {id === 'Core' && (
        <>
          <h3>{profile.name}</h3>
          <p>
            {profile.role} · {profile.location}
          </p>
          <p>{info.approach}</p>
        </>
      )}
      {id === 'Leg_R' && <Experience brief />}
      {id === 'Foot_L' && <Education />}
      {info.link && (
        <a href={info.link}>
          {info.action} <Arrow />
        </a>
      )}
    </aside>
  )
}

export function CaseStudy({ project, close }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    const trigger = document.activeElement
    el.showModal()
    return () => {
      el.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [])
  const { story } = project
  return (
    <dialog
      ref={dialog}
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <article className="case">
        <button className="close" aria-label="Close case study" onClick={close}>
          <Icon name="close" size={22} />
        </button>
        <small>{story.domain}</small>
        <h2 id="case-title">{project.title}</h2>
        <p>{project.description}</p>
        <div className="tools">
          {project.tags.join(' · ')}
          <Repository project={project} />
        </div>
        <Artwork project={project} />
        <h3>Challenge</h3>
        <p>{story.challenge}</p>
        {story.workflow.map((step) => (
          <section key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </section>
        ))}
        {story.focus && (
          <>
            <h3>{story.focusTitle}</h3>
            <p>{story.focus}</p>
          </>
        )}
        {story.note && (
          <p>
            <em>{story.note}</em>
          </p>
        )}
        {project.images.length > 0 && (
          <>
            <h3>Product screens</h3>
            <div className="gallery">
              {project.images.map((image) => (
                <figure key={image.src}>
                  <Image {...image} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </article>
    </dialog>
  )
}

export function Recruiter({ open }) {
  return (
    <main id="recruiter" className="resume" tabIndex={-1}>
      <section id="about">
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p>{profile.location} · Aspiring AI engineer</p>
        <p>{profile.summary}</p>
        <Actions />
      </section>
      <section id="projects">
        <h2>Projects</h2>
        {projects.map((project) => (
          <article key={project.id} className="listing">
            <Artwork project={project} />
            <div>
              <h3>{project.title}</h3>
              <p>{project.story.summary}</p>
              <div className="actions">
                <button className="primary" onClick={() => open(project.id)}>
                  View Case Study <Arrow />
                </button>
                <Repository project={project} />
              </div>
            </div>
          </article>
        ))}
      </section>
      <section id="stack">
        <h2>Skills</h2>
        {stackGroups.map((group) => (
          <div className="skills" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.items.join(' · ')}</p>
          </div>
        ))}
        <p>{additionalSkills.join(' · ')}</p>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <Experience />
      </section>
      <section id="education">
        <h2>Education</h2>
        <Education />
      </section>
      <section id="contact">
        <h2>Get in touch</h2>
        <div className="actions">
          <a className="primary" href={'mailto:' + profile.email}>
            <Icon name="mail" />
            {profile.email}
          </a>
          <a className="outline" href={profile.github}>
            <Icon name="github" />
            GitHub
          </a>
          <a className="outline" href={'tel:' + profile.phone}>
            {profile.phone}
          </a>
          <a download href={cv}>
            <Arrow direction="down" />
            Download CV
          </a>
        </div>
        <a href="#home">
          Back to CG. <Icon name="up" />
        </a>
      </section>
    </main>
  )
}
