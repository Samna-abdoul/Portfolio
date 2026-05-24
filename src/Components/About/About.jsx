import "./About.css"

export default function About({ bio }) {
  return (
    <section className="section">
      <div className="container">
        <h2>A propos de moi</h2>
        <p>{bio}</p>
      </div>
    </section>
  )
}
