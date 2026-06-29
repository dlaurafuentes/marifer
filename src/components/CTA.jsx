import { waLink } from '../data/content'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta__glow" aria-hidden="true" />
      <Reveal as="h2" className="cta__title">
        ¿Listo para que tu marca
        <br />
        por fin se vea como vende?
      </Reveal>
      <Reveal delay={100} className="cta__subtitle">
        Cupo limitado de proyectos al mes — para darle a cada marca la atención
        que merece.
      </Reveal>
      <Reveal delay={180}>
        <a
          className="btn btn--primary btn--lg btn--glow"
          href={waLink('Hola Fer, quiero cotizar un proyecto de diseño ahora mismo 🚀')}
          target="_blank"
          rel="noreferrer"
        >
          Quiero cotizar ahora →
        </a>
      </Reveal>
    </section>
  )
}
