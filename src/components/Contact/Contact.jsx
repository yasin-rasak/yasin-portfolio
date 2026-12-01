import './Contact.css'

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/yasin-rasak',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yasin-rasak',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/yasin.rasak/',
  },
]

function Contact() {
  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <p className="contact__eyebrow">08 / Contact</p>

      <h2 className="contact__title" id="contact-title">
        Have a good idea?
        <span>Let’s talk.</span>
      </h2>

      <a className="contact__email" href="mailto:yasinrasak7@gmail.com">
        yasinrasak7@gmail.com <span aria-hidden="true">↗</span>
      </a>

      <ul className="contact__links">
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact