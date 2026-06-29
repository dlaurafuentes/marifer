import { useEffect, useState } from 'react'
import { portfolioProjects } from '../data/content'
import Reveal from './Reveal'

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const openProject = (project) => {
    setActiveProject(project)
    setActiveIndex(0)
  }

  const closeProject = () => setActiveProject(null)

  const next = () =>
    setActiveIndex((i) => (i + 1) % activeProject.gallery.length)

  const prev = () =>
    setActiveIndex(
      (i) => (i - 1 + activeProject.gallery.length) % activeProject.gallery.length
    )

  useEffect(() => {
    const onKey = (e) => {
      if (!activeProject) return
      if (e.key === 'Escape') closeProject()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = activeProject ? 'hidden' : ''
    return () => window.removeEventListener('keydown', onKey)
  }, [activeProject, activeIndex])

  return (
    <section id="portafolio" className="portfolio">
      <Reveal className="section-eyebrow section-eyebrow--center">Portafolio</Reveal>
      <Reveal as="h2" delay={60} className="section-title section-title--center">
        Sumérgete en el abismo de la creatividad.
      </Reveal>

      <div className="portfolio__grid">
        {portfolioProjects.map((project, i) => (
          <Reveal
            as="button"
            key={project.id}
            delay={(i % 3) * 90}
            className="portfolio-item"
            onClick={() => openProject(project)}
          >
            <img
              src={project.cover}
              alt={project.gallery[0].alt}
              style={{ objectPosition: project.coverPosition || 'center' }}
              loading="lazy"
            />
            {project.gallery.length > 1 && (
              <span className="portfolio-item__count">
                +{project.gallery.length - 1}
              </span>
            )}
            <span className="portfolio-item__overlay">
              <span className="portfolio-item__category">{project.category}</span>
              <span className="portfolio-item__title">{project.title}</span>
            </span>
          </Reveal>
        ))}
      </div>

      {activeProject && (
        <div className="lightbox" onClick={closeProject}>
          <button className="lightbox__close" aria-label="Cerrar" onClick={closeProject}>
            ×
          </button>

          <figure onClick={(e) => e.stopPropagation()}>
            {activeProject.gallery.length > 1 && (
              <button
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Imagen anterior"
                onClick={prev}
              >
                ‹
              </button>
            )}

            <img
              src={activeProject.gallery[activeIndex].img}
              alt={activeProject.gallery[activeIndex].alt}
            />

            {activeProject.gallery.length > 1 && (
              <button
                className="lightbox__nav lightbox__nav--next"
                aria-label="Siguiente imagen"
                onClick={next}
              >
                ›
              </button>
            )}

            <figcaption>
              <span>{activeProject.category}</span>
              <p>{activeProject.title}</p>
              <small>{activeProject.description}</small>

              {activeProject.gallery.length > 1 && (
                <div className="lightbox__dots">
                  {activeProject.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      className={`lightbox__dot ${idx === activeIndex ? 'is-active' : ''}`}
                      aria-label={`Ver imagen ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
