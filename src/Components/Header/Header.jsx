import "./Header.css"

import "./Header.css"

export default function Header({ name, tagline }) {
  return (
    <header className="header">
      <div className="container">
        <h1>{name}</h1>
        <p>{tagline}</p>
        <nav>
          <a href="#">About</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </nav>
      </div>
    </header>
  )
}



