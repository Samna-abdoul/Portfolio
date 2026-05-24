export default function ProjectCard({ name, description }) {
  return (
    <div className="project-card">
      <h3>{name}</h3>
      <p>{description}</p>
    </div>
  )
}

