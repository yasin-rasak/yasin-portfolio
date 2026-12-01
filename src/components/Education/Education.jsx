import './Education.css'

const degrees = [
  {
    name: 'Master of Computer Applications (MCA)',
    institution: 'Jamal Mohamed College, Tiruchirappalli — 620 020',
    dates: 'June 2025 – March 2027',
    result: '82% through Semester 2',
    status: 'In progress',
  },
  {
    name: 'Bachelor’s degree in Computer Science',
    institution: 'Jamal Mohamed College, Tiruchirappalli — 620 020',
    dates: 'April 2025',
    result: '73%',
    status: 'Completed',
  },
]

function Education() {
  return (
    <section
      className="education"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="education__heading">
        <p className="education__eyebrow">04 / Education</p>
        <h2 className="education__title" id="education-title">
          Degrees and learning.
        </h2>
      </div>

      <div className="education__list">
        {degrees.map((degree) => (
          <article className="education__item" key={degree.name}>
            <p className="education__dates">{degree.dates}</p>

            <div>
              <p className="education__status">{degree.status}</p>
              <h3 className="education__degree">{degree.name}</h3>
              <p className="education__institution">{degree.institution}</p>
              <p className="education__result">{degree.result}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education