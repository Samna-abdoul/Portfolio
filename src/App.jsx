import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header/Header'
import About from './Components/About/About'
import ProjectShowcase from './Components/ProjectShowcase/ProjectShowcase'
import Contact from './Components/Contacts/Contacts'
import Footer from './Components/Footer/Footer'
import ProjectCard from './Components/ProjectCard/ProjectCard'
import ToggleButton from './Components/ToggleButton'
import SimpleForm from './Components/SimpleForm'
import Projects from './Components/Projects/Projects'
import Skills from './Components/Skills/Skills'


function App() {
  const [count, setCount] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

  const projects = [
    { id: 1, name: "Todo App", description: "Task manager built with React." },
    { id: 2, name: "Weather App", description: "Weather app using API." },
  ]
  const skills = ["React", "JavaScript","Java", "HTML", "CSS", "Node.js","Django","Python"]
  return (
    <>
    <div className={darkMode ? "dark" : ""}>
    <Header name="Samna Na-Allah Abdoul-kader" title="Frontend Developer" />
      <About bio="Créateur d'application et site web." />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact />
      {/* <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter</h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div> */}
    {/* <ToggleButton/>
    <SimpleForm /> */}
      </div>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div> */}
      {/* <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
