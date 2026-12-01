import About from './components/About/About'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Projects from './components/Projects/Projects'
import Education from './components/Education/Education'
import Skills from './components/Skills/Skills'
import Achievements from './components/Achievements/Achievements'
import Certifications from './components/Certifications/Certifications'
import Internship from './components/Internship/Internship'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Reveal from './components/Reveal/Reveal'
import SpaceCanvas from './components/SpaceCanvas/SpaceCanvas'
import SmoothScroll from './components/SmoothScroll/SmoothScroll'
import './App.css'

function App() {
  return (
    <div className="site">
      <SpaceCanvas />
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <Skills />
        </Reveal>

        <Reveal>
          <Projects />
        </Reveal>

        <Reveal>
          <Education />
        </Reveal>

        <Reveal>
          <Internship />
        </Reveal>

        <Reveal>
          <Achievements />
        </Reveal>

        <Reveal>
          <Certifications />
        </Reveal>
        
        <Reveal>
          <Contact />
        </Reveal>
        
        </main>
      <Footer />
    </div>
  )
}

export default App