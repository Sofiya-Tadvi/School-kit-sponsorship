import { useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";

// 1. We define the mini-component here outside the main Sponsor function
const KitBreakdown = () => (
  <div style={styles.breakdownContainer}>
    <h3 style={styles.breakdownTitle}>What's inside a standard kit? 🎒</h3>
    <div style={styles.breakdownGrid}>
      <div style={styles.itemCard}>📚 <span>5 Notebooks</span></div>
      <div style={styles.itemCard}>✏️ <span> Pencils & Pens</span></div>
      <div style={styles.itemCard}>📐 <span>1 Geometry Box</span></div>
      <div style={styles.itemCard}>🎒 <span>1 Durable Bag</span></div>
    </div>
    <p style={styles.breakdownTotal}>All for just <strong>Rs.300</strong> per child</p>
  </div>
);

function Sponsor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    donorType: "Individual",
    kits: "",
    message: "",
    targetAudience: "Any Child In Need",
  });

  useEffect(() => {
    const loggedOrg = JSON.parse(localStorage.getItem("loggedOrg"));
    if (loggedOrg) {
      setFormData((prev) => ({
        ...prev,
        donorType: "Organization",
        name: loggedOrg.name,
        email: loggedOrg.email
      }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const existingSubmissions = JSON.parse(localStorage.getItem("sponsorships")) || [];
    
    const newSubmission = {
      id: Date.now(),
      name: formData.name,
      kits: parseInt(formData.kits),
      date: new Date().toISOString().slice(0, 10),
      status: "Processing",
      target: formData.targetAudience
    };
    
    localStorage.setItem("sponsorships", JSON.stringify([newSubmission, ...existingSubmissions]));
    alert(`Thank you, ${formData.name}! Your pledge has been recorded.`);
    navigate("/dashboard");
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.formCard}>
        <h2 style={styles.heading}>Sponsor School Kits 🎒</h2>
        <p style={styles.subheading}>Fill out the form below to support a child's education journey.</p>

        {/* 2. ADDED HERE: Placed perfectly between the headers and the form! */}
        <KitBreakdown />

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Are you donating as an:*</label>
            <select name="donorType" value={formData.donorType} onChange={handleChange} style={styles.select} required>
              <option value="Individual">Individual</option>
              <option value="Organization">Organization / Company</option>
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>{formData.donorType === "Individual" ? "Full Name" : "Organization Name"}*</label>
            <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} style={styles.input} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address*</label>
            <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} style={styles.input} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Number of Kits to Sponsor*</label>
            <input type="number" name="kits" min="1" placeholder="e.g., 5" value={formData.kits} onChange={handleChange} style={styles.input} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Target Recipient Preference</label>
            <select name="targetAudience" value={formData.targetAudience} onChange={handleChange} style={styles.select}>
              <option value="Any Child In Need">Any Child In Need</option>
              <option value="Rural Government Schools">Rural Government Schools</option>
              <option value="Urban Public Schools">Urban Public Schools</option>
              <option value="Special Education Centres">Special Education Centres</option>
              <option value="Orphanage and Care Homes">Orphanage and Care Homes</option>
            </select>
          </div>

          <button type="submit" style={styles.button}>Submit Sponsorship</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: { display: "flex", justifyContent: "center", alignItems: "center", padding: "40px 20px", background: "#F1F5F9", minHeight: "calc(100vh - 160px)" },
  formCard: { background: "#ffffff", padding: "40px", borderRadius: "15px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)", width: "100%", maxWidth: "550px" },
  heading: { textAlign: "center", marginBottom: "8px", color: "#1E3A8A", fontSize: "28px" },
  subheading: { textAlign: "center", marginBottom: "30px", color: "#64748B", fontSize: "16px" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" },
  label: { fontSize: "14px", fontWeight: "600", color: "#334155" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "16px", outline: "none" },
  select: { padding: "12px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "16px", background: "white", outline: "none" },
  button: { marginTop: "10px", padding: "14px", background: "#F59E0B", color: "white", fontSize: "16px", fontWeight: "bold", border: "none", borderRadius: "8px", cursor: "pointer" },
  
  // 3. ADDED HERE: Styles for the new component
  breakdownContainer: { background: "#F8FAFC", padding: "20px", borderRadius: "10px", marginBottom: "30px", border: "1px solid #E2E8F0" },
  breakdownTitle: { fontSize: "18px", color: "#0F172A", marginBottom: "15px", textAlign: "center", fontWeight: "600" },
  breakdownGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" },
  itemCard: { background: "white", padding: "10px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", border: "1px solid #F1F5F9", color: "#334155" },
  breakdownTotal: { textAlign: "center", marginTop: "15px", fontSize: "15px", color: "#475569" }
};

export default Sponsor;