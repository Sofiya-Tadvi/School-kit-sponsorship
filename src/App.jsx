import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Sponsor from "./pages/sponsor";
import Dashboard from "./pages/dashboard";
import Navbar from "./components/navbar";
import OrgSignup from "./pages/orgsignup";

function App() {
  return (
    <BrowserRouter>
      {/* Wrapper to ensure full height across the site */}
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        {/* Main takes up all available space, pushing footer down */}
        <main style={{ flex: 1, paddingTop: "80px" }}> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sponsor" element={<Sponsor />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orgsignup" element={<OrgSignup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

// Moving Footer here so it stays at the bottom of all pages automatically
const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div>
          <h3>EduSponsor</h3>
          <p>Making education accessible for every child.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p>About Us • Contact • Privacy Policy</p>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <p>© 2026 EduSponsor | All Rights Reserved</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#0F172A", // Dark Slate/Navy
    color: "#F8FAFC",
    padding: "30px 20px 15px 20px",
    marginTop: "auto", // Forces it to the bottom
  },
  footerContent: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
  },
  footerBottom: {
    textAlign: "center",
    borderTop: "1px solid #334155",
    marginTop: "20px",
    paddingTop: "15px",
    fontSize: "0.9rem",
    color: "#94A3B8",
  },
};

export default App;