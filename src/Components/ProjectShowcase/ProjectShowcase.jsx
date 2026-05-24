import ProjectCard from "../ProjectCard/ProjectCard"

export default function ProjectShowcase({ projects }) {
  return (
    <section>
      <h2>Mes projets</h2>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          name={project.name}
          description={project.description}
          technologies={project.technologies}
        />
      ))}
    </section>
  )
}
