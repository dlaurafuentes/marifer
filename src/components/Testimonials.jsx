import { testimonials } from '../data/content'
import Reveal from './Reveal'

export default function Testimonials() {
  return (
    <section id="testimonios" className="testimonials">
      <Reveal className="section-eyebrow section-eyebrow--center">Prueba social</Reveal>
      <Reveal as="h2" delay={60} className="section-title section-title--center">
        Marcas que ya se sienten distintas.
      </Reveal>

      <div className="testimonials__grid">
        {testimonials.map((t, i) => (
          <Reveal as="figure" key={t.name} delay={i * 100} className="testimonial-card">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <span className="testimonial-card__name">{t.name}</span>
              <span className="testimonial-card__role">{t.role}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
