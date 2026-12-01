import './Skills.css'

const skillGroups = [
  {
    title: 'Development',
    skills: ['HTML', 'CSS', 'React', 'Python'],
  },
  {
    title: 'Tools',
    skills: ['AI tools', 'Canva', 'PowerPoint'],
  },
]

function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="skills__heading">
        <p className="skills__eyebrow">02 / Skills</p>
        <h2 className="skills__title" id="skills-title">
          A growing toolkit.
        </h2>
        <p className="skills__intro">
          Technologies and tools I’m comfortable using as I build and learn.
        </p>
      </div>

      <div className="skills__groups">
        {skillGroups.map((group) => (
          <div className="skills__group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="skills__learning">
        <p className="skills__eyebrow">Currently learning</p>
        <p className="skills__learning-name">Machine Learning</p>
      </div>
    </section>
  )
}

export default Skills