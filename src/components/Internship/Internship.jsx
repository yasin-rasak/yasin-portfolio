import './Internship.css'

const internship = {
  role: 'Graphic Design & Video Content Creation Intern',
  company: 'Horizonium Solution Pvt. Ltd.',
  dates: '28 February – 30 May 2026',
  highlights: [
    'Created social media creatives and digital content for visual communication and promotion.',
    'Contributed to branding, poster creation, and video content production.',
    'Worked with the creative team on design and content creation tasks.',
  ],
}

function Internship() {
  return (
    <section
      className="internship"
      id="internship"
      aria-labelledby="internship-title"
    >
      <div className="internship__heading">
        <p className="internship__eyebrow">05 / Internship</p>
        <h2 className="internship__title" id="internship-title">
          Experience through practice.
        </h2>
      </div>

      <article className="internship__entry">
        <p className="internship__dates">{internship.dates}</p>
        <h3 className="internship__role">{internship.role}</h3>
        <p className="internship__company">{internship.company}</p>

        <ul className="internship__highlights">
          {internship.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </article>
    </section>
  )
}

export default Internship