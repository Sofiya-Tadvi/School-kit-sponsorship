import React, { useState, useEffect } from "react";

function Dashboard() {
  const [recentSponsors, setRecentSponsors] = useState([
    { id: 1, name: "Social Corporation", kits: 25, date: "2026-04-05", status: "Delivered" },
    { id: 2, name: "Sara Mishra", kits: 5, date: "2026-04-03", status: "In Transit" },
  ]);

  useEffect(() => {
    // Fetch live sponsorships from local storage
    const savedSponsorships = JSON.parse(localStorage.getItem("sponsorships")) || [];
    
    // Merge the real user data with our default hardcoded display data
    if (savedSponsorships.length > 0) {
      setRecentSponsors([...savedSponsorships, ...recentSponsors]);
    }
  }, []);

  // Calculate dynamic totals based on our data array!
  const totalKits = recentSponsors.reduce((acc, curr) => acc + curr.kits, 0);
  const childrenHelped = Math.floor(totalKits * 0.85); // Assuming 85% directly impacts a child

  const schoolData = [
    { type: "Rural Government Schools", percentage: 54, color: "#1E3A8A" },
    { type: "Urban Public Schools", percentage: 25, color: "#F59E0B" },
    { type: "Special Education Centers", percentage: 13, color: "#10B981" },
    { type: "Orphanages & Care Homes", percentage: 8, color: "#EF4444" },
  ];

  // LEADERBOARD LOGIC: Sums kits by name and sorts in descending order
  const getLeaderboard = () => {
    const totals = {};
    recentSponsors.forEach(sponsor => {
      totals[sponsor.name] = (totals[sponsor.name] || 0) + sponsor.kits;
    });

    return Object.entries(totals)
      .map(([name, kits]) => ({ name, kits }))
      .sort((a, b) => b.kits - a.kits)
      .slice(0, 4); // Shows the top 4 sponsors
  };

  const topSponsors = getLeaderboard();

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.headerArea}>
        <h1 style={styles.mainHeading}>Impact Dashboard</h1>
        <p style={styles.subHeading}>Real-time overview of your collective contributions and reach.</p>
      </div>

      {/* KPI SUMMARY CARDS */}
      <div style={styles.kpiGrid}>
        <div style={styles.kpiCard}>
          <span style={styles.kpiEmoji}>🎒</span>
          <div>
            <h3 style={styles.kpiValue}>{totalKits}</h3>
            <p style={styles.kpiLabel}>Total Kits Sponsored</p>
          </div>
        </div>
        <div style={styles.kpiCard}>
          <span style={styles.kpiEmoji}>👧🏽</span>
          <div>
            <h3 style={styles.kpiValue}>{childrenHelped}</h3>
            <p style={styles.kpiLabel}>Children Impacted</p>
          </div>
        </div>
        <div style={styles.kpiCard}>
          <span style={styles.kpiEmoji}>🏫</span>
          <div>
            <h3 style={styles.kpiValue}>14</h3>
            <p style={styles.kpiLabel}>Partner Schools</p>
          </div>
        </div>
        <div style={styles.kpiCard}>
          <span style={styles.kpiEmoji}>🌍</span>
          <div>
            <h3 style={styles.kpiValue}>85%</h3>
            <p style={styles.kpiLabel}>Target Goal Reached</p>
          </div>
        </div>
      </div>

      {/* CHARTS, TABLES & LEADERBOARD */}
      <div style={styles.contentGrid}>
        
        {/* 1. Custom Chart */}
        <div style={styles.chartCard}>
          <h3 style={styles.cardTitle}>Kits Distributed by School Type</h3>
          <p style={styles.cardSub}>Where your donations are making a difference</p>
          
          <div style={styles.chartWrapper}>
            {schoolData.map((item, index) => (
              <div key={index} style={styles.chartRow}>
                <div style={styles.chartLabelArea}>
                  <span style={styles.chartLabel}>{item.type}</span>
                  <span style={styles.chartValue}>{Math.round((totalKits * item.percentage) / 100)} kits ({item.percentage}%)</span>
                </div>
                <div style={styles.barBackground}>
                  <div style={{ ...styles.barFill, width: `${item.percentage}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. LEADERBOARD / WALL OF FAME */}
        <div style={styles.chartCard}>
          <h3 style={styles.cardTitle}>Wall of Fame 🏆</h3>
          <p style={styles.cardSub}>Honoring our top contributing heroes</p>
          
          <div style={styles.leaderboardWrapper}>
            {topSponsors.map((sponsor, index) => (
              <div key={index} style={styles.leaderboardRow}>
                <div style={styles.rankBadge(index)}>
                  {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : index + 1}
                </div>
                <div style={styles.leaderboardName}>{sponsor.name}</div>
                <div style={styles.leaderboardKits}>{sponsor.kits} Kits</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Recent Transactions */}
        <div style={{...styles.chartCard, gridColumn: "1 / -1"}}>
          <h3 style={styles.cardTitle}>Recent Sponsorships</h3>
          <p style={styles.cardSub}>The latest contributions to our cause</p>
          
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeaderRow}>
                <th style={styles.th}>Sponsor</th>
                <th style={styles.th}>Kits</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentSponsors.map((sponsor) => (
                <tr key={sponsor.id} style={styles.tableRow}>
                  <td style={styles.td}>{sponsor.name}</td>
                  <td style={{...styles.td, fontWeight: "600"}}>{sponsor.kits}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      background: sponsor.status === "Delivered" ? "#DEF7EC" : sponsor.status === "In Transit" ? "#FEF08A" : "#DBEAFE",
                      color: sponsor.status === "Delivered" ? "#03543F" : sponsor.status === "In Transit" ? "#713F12" : "#1E40AF"
                    }}>
                      {sponsor.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

const styles = {
  dashboardContainer: { padding: "40px 20px", background: "#F8FAFC", minHeight: "100vh", boxSizing: "border-box" },
  headerArea: { maxWidth: "1200px", margin: "0 auto 30px auto", textAlign: "left" },
  mainHeading: { fontSize: "32px", color: "#0F172A", marginBottom: "5px" },
  subHeading: { fontSize: "16px", color: "#64748B" },
  
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", maxWidth: "1200px", margin: "0 auto 40px auto" },
  kpiCard: { background: "#FFFFFF", padding: "20px", borderRadius: "12px", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)", display: "flex", alignItems: "center", gap: "15px", textAlign: "left" },
  kpiEmoji: { fontSize: "32px", background: "#F1F5F9", padding: "10px", borderRadius: "10px" },
  kpiValue: { fontSize: "28px", fontWeight: "bold", color: "#0F172A", margin: 0 },
  kpiLabel: { fontSize: "14px", color: "#64748B", margin: 0 },
  
  contentGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "30px", maxWidth: "1200px", margin: "0 auto", alignItems: "start" },
  chartCard: { background: "#FFFFFF", padding: "30px", borderRadius: "12px", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)", textAlign: "left" },
  cardTitle: { fontSize: "20px", color: "#0F172A", margin: "0 0 5px 0" },
  cardSub: { fontSize: "14px", color: "#64748B", margin: "0 0 25px 0" },
  
  chartWrapper: { display: "flex", flexDirection: "column", gap: "20px" },
  chartRow: { display: "flex", flexDirection: "column", gap: "8px" },
  chartLabelArea: { display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: "500", color: "#334155" },
  barBackground: { width: "100%", height: "12px", background: "#E2E8F0", borderRadius: "6px", overflow: "hidden" },
  barFill: { height: "100%", borderRadius: "6px", transition: "width 0.5s ease-in-out" },
  
  leaderboardWrapper: { display: "flex", flexDirection: "column", gap: "12px" },
  leaderboardRow: { display: "flex", alignItems: "center", padding: "12px", background: "#F8FAFC", borderRadius: "8px", border: "1px solid #F1F5F9" },
  rankBadge: (index) => ({
    width: "32px", height: "32px", background: index === 0 ? "#FEF3C7" : index === 1 ? "#E2E8F0" : index === 2 ? "#FFEDD5" : "#F1F5F9",
    display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", fontWeight: "bold", fontSize: "14px", marginRight: "12px"
  }),
  leaderboardName: { flex: 1, fontSize: "15px", fontWeight: "500", color: "#334155" },
  leaderboardKits: { fontWeight: "600", color: "#1E3A8A", fontSize: "15px" },

  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  tableHeaderRow: { borderBottom: "2px solid #E2E8F0" },
  th: { padding: "12px 8px", fontSize: "14px", color: "#64748B", fontWeight: "600" },
  tableRow: { borderBottom: "1px solid #F1F5F9" },
  td: { padding: "16px 8px", fontSize: "15px", color: "#334155" },
  statusBadge: { padding: "4px 8px", borderRadius: "12px", fontSize: "12px", fontWeight: "600" },
};

export default Dashboard;