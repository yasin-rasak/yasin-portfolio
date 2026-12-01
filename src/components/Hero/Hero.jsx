import './Hero.css'

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <p className="hero__eyebrow">Computer Applications Student</p>

      <h1 className="hero__title" id="hero-title">
        Building
        <span>What’s next.</span>
      </h1>

      <p className="hero__copy">
        Learning technology. Exploring ideas. Building something better every
        day.
      </p>

      <a className="hero__link" href="#about">
        Explore my world <span aria-hidden="true">↘</span>
      </a>
    </section>
  )
}

export default Hero