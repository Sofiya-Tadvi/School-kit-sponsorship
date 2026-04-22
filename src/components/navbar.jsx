import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>EduSponsor</h2>
      <div style={styles.linkContainer}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/sponsor" style={styles.link}>Sponsor</Link>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    width: "90%", // Pulled in slightly more to make sure edges are safe
    maxWidth: "1200px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#1E3A8A", // Theme Deep Blue
    padding: "15px 30px",
    color: "white",
    position: "fixed", 
    top: "15px", 
    left: "50%",
    transform: "translateX(-50%)", // Centers it perfectly
    borderRadius: "10px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    zIndex: 1000, 
    boxSizing: "border-box", // Prevents padding from pushing width over 90%
  },

  logo: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "bold",
    color: "white",
  },

  linkContainer: {
    display: "flex",
    gap: "15px", // Clean spacing between buttons
    alignItems: "center",
  },

  link: {
    padding: "8px 16px",
    textDecoration: "none",
    color: "white",
    border: "1px solid rgba(255, 255, 255, 0.4)", // Softer white border
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "500",
    transition: "all 0.2s ease",
  },
};

export default Navbar;