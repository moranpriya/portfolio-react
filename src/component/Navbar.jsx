import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      background: "#2c3e50",
      padding: "15px",
      textAlign: "center"
    }}>
      <h3 style={{ color: "white", marginBottom: "10px" }}>
        Puja Priya Moran
      </h3>

      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/education" style={linkStyle}>Education</Link>
        <Link to="/skills" style={linkStyle}>Skills</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <Link to="/weather" style={linkStyle}>Weather</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  margin: "0 10px",
  color: "#00d4ff",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Navbar;