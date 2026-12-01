import './Achievements.css'

const achievements = [
  {
    title: 'Chairman — SWAP 2K26',
    organization: 'Jamal Mohamed College',
    year: '2026',
    category: 'Leadership',
    description:
      'Served as chairman for the national-level inter-collegiate symposium, overseeing the event and coordinating organizers and participants.',
  },
  {
    title: 'Event Volunteer — Jamal Expo 2025',
    organization: 'Jamal Mohamed College',
    year: '2025',
    category: 'Volunteering',
    description:
      'Supported event activities and helped with the organization and execution of the exhibition.',
  },
  {
    title: 'Slide Ride — AURORA ’25',
    organization: 'Bon Secours Arts and Science College for Women',
    year: '2025',
    category: 'Participation',
    description:
      'Participated in the international technical symposium event on 6 August 2025 and received a certificate of appreciation.',
  },
  {
    title: 'Runner-up — Paper Presentation',
    organization: 'Jamal Institute of Management, Jamal Mohamed College',
    year: '2024',
    category: 'Award',
    description:
      'Placed runner-up in the undergraduate competition with a presentation on “The Role of Digital Transformation in Modern Management.”',
  },
]

function Achievements() {
  return (
    <section
      className="achievements"
      id="achievements"
      aria-labelledby="achievements-title"
    >
      <div className="achievements__heading">
        <p className="achievements__eyebrow">05 / Achievements</p>
        <h2 className="achievements__title" id="achievements-title">
          Leadership and recognition.
        </h2>
      </div>

      <div className="achievements__grid">
        {achievements.map((achievement) => (
          <article className="achievement-card" key={achievement.title}>
            <div className="achievement-card__meta">
              <span>{achievement.category}</span>
              <span>{achievement.year}</span>
            </div>
            <h3 className="achievement-card__title">{achievement.title}</h3>
            <p className="achievement-card__organization">
              {achievement.organization}
            </p>
            <p className="achievement-card__description">
              {achievement.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Achievements