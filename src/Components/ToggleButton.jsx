import { useState } from "react"

export default function ToggleButton() {
    
  const [isVisible, setIsVisible] = useState(true)

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>

      <button onClick={() => setIsVisible(!isVisible)}>
        Toggle
      </button>

      {isVisible && (
        <p>Le contenu est visible</p>
      )}

    </div>
  )
}
