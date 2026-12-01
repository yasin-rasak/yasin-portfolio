import './Certifications.css'

const certifications = [
  {
    name: 'Machine Learning for Beginners',
    issuer: 'Sololearn',
    date: 'Issued 8 August 2026',
  },
  {
    name: 'Python Intermediate',
    issuer: 'Sololearn',
    date: 'Issued 8 August 2026',
  },
  {
    name: 'Introduction to Python',
    issuer: 'Sololearn',
    date: 'Issued 1 August 2026',
  },
  {
    name: 'TypeScript — Value Added Course',
    issuer: 'Department of Computer Science, Jamal Mohamed College',
    date: '15–20 June 2026',
    grade: 'A',
  },
]

function Certifications() {
  return (
    <section
      className="certifications"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="certifications__heading">
        <p className="certifications__eyebrow">06 / Certifications</p>
        <h2 className="certifications__title" id="certifications-title">
          Courses and credentials.
        </h2>
      </div>

      <div className="certifications__grid">
        {certifications.map((certification) => (
          <article
            className="certification-card"
            key={certification.name}
          >
            <p className="certification-card__date">{certification.date}</p>
            <h3 className="certification-card__name">{certification.name}</h3>
            <p className="certification-card__issuer">{certification.issuer}</p>
            {certification.grade && (
              <p className="certification-card__grade">
                Grade: {certification.grade}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Certifications