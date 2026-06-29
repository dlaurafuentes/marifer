export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="footer__brand-row">
            <img src="/img/logo-keiler-dd-mark.png" alt="Keiler.dd" className="navbar__logo-mark" />
          </span>
          <p>Directo al abismo de la creatividad.</p>
        </div>

        <div className="footer__contact">
          <h4>Contacto</h4>
          <a href="tel:+522721763915">+52 272 176 3915</a>
          <a href="mailto:fer.music.24@gmail.com">fer.music.24@gmail.com</a>
          <span>Orizaba, Ver. · México</span>
        </div>

        <div className="footer__social">
          <h4>Redes</h4>
          <a href="https://instagram.com/keiler.dd" target="_blank" rel="noreferrer">
            Instagram — @keiler.dd
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} María Fernanda López — Keiler.dd. Diseño que convierte, no
          que decora.
        </p>
      </div>
    </footer>
  )
}
