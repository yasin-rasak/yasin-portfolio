import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a className="site-footer__brand" href="#top" aria-label="Back to home">
          Y<span>.</span>
        </a>

        <p className="site-footer__note">Learning. Building. Improving.</p>
        <p className="site-footer__copyright">© {currentYear} Yasin</p>
        <p className="site-footer__credit">Built with React and curiosity.</p>

        <a className="site-footer__top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer