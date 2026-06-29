import { services, waLink } from '../data/content'
import Reveal from './Reveal'

export default function Services() {
  return (
    <section id="servicios" className="services">
      <Reveal className="section-eyebrow section-eyebrow--center">Servicios</Reveal>
      <Reveal as="h2" delay={60} className="section-title section-title--center">
        Diseño que convierte, no que decora.
      </Reveal>

      <div className="services__grid">
        {services.map((service, i) => (
          <Reveal as="article" key={service.id} delay={i * 90} className="service-card">
            <span className="service-card__index">0{i + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-card__tag">{service.tag}</span>
            <a
              className="service-card__link"
              href={waLink(`Hola Fer, me interesa el servicio de ${service.title} 🙌`)}
              target="_blank"
              rel="noreferrer"
            >
              Cotizar esto →
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
