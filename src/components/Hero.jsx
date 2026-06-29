import profilePhoto from '../assets/maria-fernanda-lopez-disenadora-grafica.png'
import { waLink } from '../data/content'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__blobs" aria-hidden="true">
        <span className="blob blob--teal" />
        <span className="blob blob--purple" />
        <span className="blob blob--green" />
      </div>

      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__emblems" aria-hidden="true">
        <img
          src="/img/logo-keiler-dd-emblema.png"
          alt=""
          className="hero__emblem hero__emblem--left"
        />
        <img
          src="/img/logo-keiler-dd-emblema.png"
          alt=""
          className="hero__emblem hero__emblem--right"
        />
      </div>

      <div className="hero__layout">
        <div className="hero__content">
          <Reveal className="hero__eyebrow">
            Diseño Gráfico · Branding · Orizaba, Ver. → México
          </Reveal>

          <Reveal as="h1" delay={80} className="hero__title">
            Tu marca no necesita
            <span className="hero__title-highlight"> verse bonita.</span>
            <br />
            Necesita <span className="hero__title-script">dejar huella.</span>
          </Reveal>

          <Reveal delay={160} className="hero__subtitle">
            Soy Fer, la cabeza detrás de <strong>Keiler.dd</strong>. No reciclo
            plantillas ni relleno feeds — me sumerjo en tu marca hasta encontrar
            lo que la hace imposible de ignorar. Si buscas algo bonito y
            olvidable, no soy yo.
          </Reveal>

          <Reveal delay={240} className="hero__cta">
            <a
              className="btn btn--primary btn--lg"
              href={waLink('Hola Fer, quiero cotizar un proyecto de diseño ✨')}
              target="_blank"
              rel="noreferrer"
            >
              Trabaja conmigo →
            </a>
            <a className="btn btn--ghost btn--lg" href="#portafolio">
              Ver portafolio
            </a>
          </Reveal>

          <Reveal delay={320} className="hero__tagline">
            <em>“Directo al abismo de la creatividad.”</em>
          </Reveal>
        </div>

        <Reveal delay={120} className="hero__visual">
          <div className="photo-frame photo-frame--lg">
            <img
              src={profilePhoto}
              alt="María Fernanda López de la Cruz, diseñadora gráfica creadora de Keiler.dd"
              className="photo-frame__img"
            />
          </div>
          <span className="hero__visual-name">
            <img src="/img/logo-keiler-dd-mark.png" alt="Keiler.dd" className="hero__visual-mark" />
            María Fernanda López
          </span>
          <span className="hero__visual-role">Diseñadora Gráfica & Branding</span>
        </Reveal>
      </div>

      <a className="hero__scroll" href="#sobre-mi" aria-label="Ir a la siguiente sección">
        <span />
      </a>
    </section>
  )
}
