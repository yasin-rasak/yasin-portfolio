import './About.css'

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <p className="about__eyebrow">01 / About</p>

      <h2 className="about__title" id="about-title">
        Curious by nature.
        <span>Building by practice.</span>
      </h2>

      <p className="about__text">
        I’m pursuing an MCA after a computer science background. I’m interested
        in software development and learning how ideas become useful tools.
        I’m building my skills through hands-on practice, one step at a time.
      </p>
    </section>
  )
}

export default About