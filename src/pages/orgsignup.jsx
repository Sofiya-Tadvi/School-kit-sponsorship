import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OrgSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    orgName: "",
    regNumber: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save the logged-in organization session to local storage
    localStorage.setItem("loggedOrg", JSON.stringify({
      name: formData.orgName,
      email: formData.email,
      isOrg: true
    }));
    
    alert(`Welcome, ${formData.orgName}! Your organization account has been created.`);
    
    // Redirect them straight to the sponsor page
    navigate("/sponsor");
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.formCard}>
        <div style={styles.badge}>For Businesses & NGOs</div>
        <h2 style={styles.heading}>Partner With Us 🤝</h2>
        <p style={styles.subheading}>Register your organization to sponsor bulk kits and track your CSR impact.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Organization Name*</label>
            <input type="text" name="orgName" placeholder="e.g., Acme Corp or Help Foundation" value={formData.orgName} onChange={handleChange} style={styles.input} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Address</label>
            <input type="text" name="regNumber" placeholder="e.g., 123 Main St, City, State" value={formData.address} onChange={handleChange} style={styles.input} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Official Email Address*</label>
            <input type="email" name="email" placeholder="contact@organization.com" value={formData.email} onChange={handleChange} style={styles.input} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Create Password*</label>
            <input type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} style={styles.input} required />
          </div>

          <button type="submit" style={styles.button}>Register Organization</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: { display: "flex", justifyContent: "center", alignItems: "center", padding: "40px 20px", background: "#F1F5F9", minHeight: "calc(100vh - 160px)" },
  formCard: { background: "#ffffff", padding: "40px", borderRadius: "15px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)", width: "100%", maxWidth: "500px", position: "relative" },
  badge: { position: "absolute", top: "15px", right: "15px", background: "#E0F2FE", color: "#0369A1", padding: "5px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" },
  heading: { textAlign: "left", marginBottom: "8px", color: "#1E3A8A", fontSize: "28px" },
  subheading: { textAlign: "left", marginBottom: "30px", color: "#64748B", fontSize: "15px", lineHeight: "1.5" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" },
  label: { fontSize: "14px", fontWeight: "600", color: "#334155" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "16px", outline: "none" },
  button: { marginTop: "10px", padding: "14px", background: "#1E3A8A", color: "white", fontSize: "16px", fontWeight: "bold", border: "none", borderRadius: "8px", cursor: "pointer" }
};

export default OrgSignup;