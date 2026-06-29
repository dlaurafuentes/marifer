import { skills, stats, tools } from '../data/content'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="sobre-mi" className="about">
      <div className="about__grid">
        <Reveal className="about__visual">
          <span className="about__halo" aria-hidden="true" />
          <div className="about__quote-card">
            <img
              src="/img/portafolio/keiler-dd/banner-ig.png"
              alt="Pieza de marca personal Keiler.dd con fotografía submarina y tipografía bold"
              className="about__quote-img"
            />
          </div>
          <a
            className="btn btn--ghost about__cv-btn"
            href="/cv/cv-maria-fernanda-lopez.png"
            download="CV-Maria-Fernanda-Lopez-Keiler.dd.png"
          >
            ⬇ Descargar CV
          </a>
        </Reveal>

        <div className="about__copy">
          <Reveal className="section-eyebrow">Sobre mí</Reveal>
          <Reveal as="h2" delay={80} className="section-title">
            No vendo plantillas.
            <br />
            Materializo ideas.
          </Reveal>

          <Reveal delay={160} className="about__text">
            Soy <strong>María Fernanda López de la Cruz</strong>, diseñadora gráfica
            egresada de la Universidad Popular Autónoma de Veracruz, con diplomado
            en CETEC Orizaba. Detrás de Keiler.dd hay más de 4 años puliendo el ojo
            para el detalle: del trazo en Illustrator a la estrategia visual completa
            de una marca.
          </Reveal>

          <Reveal delay={220} className="about__text">
            Desarrollé la identidad corporativa integral de <strong>Grupo CCABA</strong> y,
            antes, como diseñadora Jr. en <strong>ERUKA</strong>, diseñé prendas,
            accesorios y propuestas de identidad mientras gestionaba el contenido de
            redes sociales que sostiene a una marca viva. Sé lo que es diseñar bajo
            presión real, con clientes reales y resultados que se miden.
          </Reveal>

          <Reveal delay={280} className="about__text about__text--accent">
            Si buscas a alguien que solo "haga bonito", no soy yo. Si buscas a
            alguien que entienda tu marca y la convierta en algo imposible de
            ignorar, hablemos.
          </Reveal>

          <Reveal delay={340} className="about__stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={380} className="about__skills">
            {skills.map((skill) => (
              <div key={skill.title} className="skill-item">
                <h4>{skill.title}</h4>
                <p>{skill.description}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={420} className="about__tools-block">
            <span className="about__tools-label">Herramientas que domina</span>
            <div className="about__tools">
              {tools.map((tool) => (
                <span key={tool} className="tool-pill">
                  {tool}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
