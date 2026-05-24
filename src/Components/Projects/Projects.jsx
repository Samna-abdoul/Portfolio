import ProjectCard from "../ProjectCard/ProjectCard";
import "./Projects.css"

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projets</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              name={project.name}
              description={project.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
