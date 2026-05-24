export default function Footer({ name }) {
  return (
    <footer style={{
      backgroundColor: "#eee",
      padding: "10px",
      textAlign: "center"
    }}>
      <p>© 2024 {name}</p>
    </footer>
  )
}
