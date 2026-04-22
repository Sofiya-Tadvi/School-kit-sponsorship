import { Link } from "react-router-dom";

function Home() {
  // Hardcoded success stories data
  const stories = [
    {
      id: 1,
      name: "Aarav M.",
      age: 10,
      dream: "Wants to be a Doctor",
      quote: "Getting my own backpack and geometry box made me feel so special. I love going to school now!",
      img: "https://images.unsplash.com/photo-1543269865-cbf427effbad"
    },
    {
      id: 2,
      name: "Sriya K.",
      age: 12,
      dream: "Wants to be a Teacher",
      quote: "My parents couldn't afford notebooks this year. This sponsorship saved my school year.",
      img: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a"
    }
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Support a Child’s Education 📚</h1>
        <p style={styles.heroSubtitle}>Sponsor school kits and help build a brighter future.</p>
        
        {/* BUTTON CONTAINER FOR BOTH ACTIONS */}
        <div style={styles.buttonGroup}>
          <Link to="/sponsor">
            <button style={styles.button}>Start Sponsoring</button>
          </Link>
          
          <Link to="/orgsignup">
            <button style={styles.secondaryButton}>Are you a business? Partner with us</button>
          </Link>
        </div>
      </section>

      {/* 2. PROGRESS GOAL BAR (New Feature) */}
      <div style={styles.goalBanner}>
        <div style={styles.goalInner}>
          <div style={styles.goalTexts}>
            <h3 style={styles.goalHeading}>Help us reach 1,000 kits before school starts! 🏁</h3>
            <span style={styles.goalNumbers}><strong>620</strong> / 1000 Sponsored</span>
          </div>
          <div style={styles.goalBarBg}>
            <div style={styles.goalBarFill} />
          </div>
        </div>
      </div>

      <div style={styles.pageWrapper}>
        {/* 3. INITIATIVE SECTION */}
        <section style={styles.sectionSplit}>
          <div style={styles.textContent}>
            <h2 style={styles.sectionHeading}>Our Initiative</h2>
            <p style={styles.textBlock}>
              The School Kit Sponsorship System connects generous donors with
              underprivileged children who lack basic school supplies. Your
              contribution helps provide notebooks, bags, stationery, and hope.
            </p>
          </div>
          <div style={styles.imageContent}>
            <img
              src="https://images.unsplash.com/photo-1588072432836-e10032774350"
              alt="children in school"
              style={styles.image}
            />
          </div>
        </section>

        {/* 4. HISTORY SECTION */}
        <section style={styles.sectionSplitReverse}>
          <div style={styles.imageContent}>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
              alt="rural school"
              style={styles.image}
            />
          </div>
          <div style={styles.textContent}>
            <h2 style={styles.sectionHeading}>Our History</h2>
            <p style={styles.textBlock}>
              Started as a small community effort, this initiative has grown into a
              platform impacting hundreds of children. Inspired by real challenges
              faced in rural education, we aim to bridge the gap.
            </p>
          </div>
        </section>

        {/* 5. SUCCESS STORIES SECTION (New Feature) */}
        <section style={styles.testimonialsSection}>
          <h2 style={styles.centerHeading}>Smiles You Made Possible 😊</h2>
          <p style={styles.centerSubtitle}>Real stories of impact from our sponsored children.</p>
          
          <div style={styles.testimonialGrid}>
            {stories.map(story => (
              <div key={story.id} style={styles.testimonialCard}>
                <img src={story.img} alt={story.name} style={styles.avatar} />
                <div style={styles.storyContent}>
                  <p style={styles.quote}>"{story.quote}"</p>
                  <h4 style={styles.storyAuthor}>{story.name}, {story.age}</h4>
                  <span style={styles.storyDream}>🌟 {story.dream}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FOUNDATION SECTION */}
        <section style={styles.sectionSplit}>
          <div style={styles.textContent}>
            <h2 style={styles.sectionHeading}>Foundation Info</h2>
            <p style={styles.textBlock}>
              We collaborate with NGOs and schools to ensure every sponsored kit
              reaches the right child. Transparency and impact are at the heart of
              our mission.
            </p>
          </div>
          <div style={styles.imageContent}>
            <img
              src="https://images.unsplash.com/photo-1596495578065-6e0763fa1178"
              alt="kids with backpacks"
              style={styles.image}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "100px 20px",
    background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
    color: "#1E3A8A",
  },
  heroTitle: {
    fontSize: "3rem",
    marginBottom: "15px",
    fontWeight: "800",
    color: "#0F172A",
  },
  heroSubtitle: {
    fontSize: "1.25rem",
    marginBottom: "30px",
    color: "#1E40AF",
    maxWidth: "600px",
    margin: "0 auto 30px auto",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap", // Stacks buttons vertically on small mobile screens
  },
  button: {
    padding: "14px 28px",
    background: "#F59E0B",
    color: "white",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s ease, background 0.2s ease",
  },
  secondaryButton: {
    padding: "14px 28px",
    background: "transparent",
    color: "#1E3A8A",
    border: "2px solid #1E3A8A",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "background 0.2s ease, color 0.2s ease",
  },

  // GOAL BANNER STYLES
  goalBanner: {
    background: "#FFFFFF",
    borderBottom: "1px solid #E2E8F0",
    padding: "30px 20px",
  },
  goalInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  goalTexts: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },
  goalHeading: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0F172A",
    margin: 0,
  },
  goalNumbers: {
    fontSize: "16px",
    color: "#475569",
  },
  goalBarBg: {
    width: "100%",
    height: "16px",
    background: "#E2E8F0",
    borderRadius: "8px",
    overflow: "hidden",
  },
  goalBarFill: {
    width: "62%", // Sets standard fill proportion
    height: "100%",
    background: "#10B981", // Success green
    borderRadius: "8px",
  },

  pageWrapper: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
  },
  sectionSplit: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "50px",
    padding: "60px 0",
    flexWrap: "wrap",
  },
  sectionSplitReverse: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "50px",
    padding: "60px 0",
    flexWrap: "wrap-reverse",
  },
  textContent: {
    flex: "1",
    minWidth: "300px",
    textAlign: "left",
  },
  imageContent: {
    flex: "1",
    minWidth: "300px",
    display: "flex",
    justifyContent: "center",
  },
  sectionHeading: {
    fontSize: "2rem",
    color: "var(--text-h)",
    marginBottom: "15px",
    fontWeight: "700",
  },
  textBlock: {
    lineHeight: "1.7",
    fontSize: "1.1rem",
    color: "var(--text)",
  },
  image: {
    width: "100%",
    maxWidth: "500px",
    height: "320px",
    objectFit: "cover",
    borderRadius: "15px",
    boxShadow: "var(--shadow)",
  },

  // TESTIMONIAL STYLES
  testimonialsSection: {
    padding: "60px 0",
    textAlign: "center",
  },
  centerHeading: {
    fontSize: "2.5rem",
    color: "var(--text-h)",
    fontWeight: "800",
    marginBottom: "10px",
  },
  centerSubtitle: {
    fontSize: "1.1rem",
    color: "var(--text)",
    marginBottom: "40px",
  },
  testimonialGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
  },
  testimonialCard: {
    background: "var(--card-bg, #FFFFFF)",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "var(--shadow)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "20px",
  },
  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  storyContent: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  quote: {
    fontSize: "1rem",
    fontStyle: "italic",
    color: "var(--text)",
    lineHeight: "1.6",
  },
  storyAuthor: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#0F172A",
    margin: 0,
  },
  storyDream: {
    fontSize: "14px",
    color: "#059669",
    fontWeight: "600",
  }
};

export default Home;