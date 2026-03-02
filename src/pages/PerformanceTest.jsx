import React, { useState, useEffect } from "react";
import axios from "axios";

/**
 * PerformanceTest Component
 * Purpose: Visualizing the React Lifecycle, Re-renders, and API Optimization.
 */
const PerformanceTest = () => {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- STEP 1: Normal Function (Executes on every render) ---
  const fetchPatientsNormal = () => {
    console.log(
      "%c ⚡ Step 1: Normal Function Called (Re-render)", 
      "color: #ff9800; font-weight: bold; border: 1px solid #ff9800; padding: 2px 5px;"
    );
  };
  
  // Calling it directly in the component body
  fetchPatientsNormal();


  // --- STEP 2: useEffect (Executes only once on Mount) ---
  useEffect(() => {
    console.log(
      "%c 🟢 Step 2: useEffect Called (Mount Only)", 
      "color: #4caf50; font-weight: bold; border: 1px solid #4caf50; padding: 2px 5px;"
    );
  }, []);


  // --- STEP 3: Correct API Method (Single Call) ---
  useEffect(() => {
    const getApiData = async () => {
      console.log("%c 🚀 Step 3: API Request Initiated", "color: #2196f3; font-style: italic;");
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(response.data);
        setLoading(false);
        console.log("%c ✅ Step 3: API Success - Data Loaded", "color: #2196f3; font-weight: bold;");
      } catch (error) {
        console.error("API Error:", error);
        setLoading(false);
      }
    };

    getApiData();
  }, []); // Empty dependency array ensures this only runs once.

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.mainTitle}>Performance & Lifecycle Module</h1>
        <p style={styles.subTitle}>
          Open <strong>Developer Tools (F12)</strong> to monitor execution logic in real-time.
        </p>
      </div>

      <div style={styles.grid}>
        {/* Left Column: Interactive Controls */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Trigger Re-render</h2>
          <p style={styles.text}>
            Clicking this button updates the state, forcing the component to re-render.
          </p>
          
          <div style={styles.actionArea}>
            <button 
              style={styles.primaryButton} 
              onClick={() => setCount(prev => prev + 1)}
            >
              Update State (Count: {count})
            </button>
          </div>

          <div style={styles.infoBox}>
            <p style={{...styles.text, marginBottom: 5}}><strong>Expected Behavior:</strong></p>
            <ul style={styles.list}>
              <li><span style={styles.labelOrange}>Normal Function:</span> Fires every click.</li>
              <li><span style={styles.labelGreen}>useEffect:</span> Remains silent (runs once).</li>
              <li><span style={styles.labelBlue}>API Call:</span> Remains silent (runs once).</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Data Output */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Optimized API Results</h2>
          <p style={styles.text}>Data fetched via <code>useEffect</code> dependency-control.</p>

          {loading ? (
            <div style={styles.skeleton}>Loading synchronized data...</div>
          ) : (
            <div style={styles.tableScroll}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Patient Name</th>
                    <th style={styles.th}>Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {users.slice(0, 6).map((user) => (
                    <tr key={user.id}>
                      <td style={styles.td}>{user.id}</td>
                      <td style={styles.td}><strong>{user.name}</strong></td>
                      <td style={styles.td}>{user.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};















// --- Professional Styling Objects ---
const styles = {
  page: {
    backgroundColor: "#f1f5f9",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
  },
  mainTitle: {
    fontSize: "32px",
    color: "#0f172a",
    fontWeight: "800",
    margin: 0,
  },
  subTitle: {
    fontSize: "16px",
    color: "#64748b",
    marginTop: "8px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: "24px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
    border: "1px solid #e2e8f0",
  },
  cardTitle: {
    fontSize: "20px",
    color: "#1e293b",
    marginBottom: "12px",
    borderBottom: "2px solid #f1f5f9",
    paddingBottom: "10px",
  },
  text: {
    fontSize: "14px",
    color: "#475569",
    lineHeight: "1.6",
  },
  actionArea: {
    margin: "20px 0",
  },
  primaryButton: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "15px",
    transition: "transform 0.1s, background 0.2s",
  },
  infoBox: {
    backgroundColor: "#f8fafc",
    padding: "15px",
    borderRadius: "8px",
    marginTop: "20px",
  },
  list: {
    paddingLeft: "20px",
    fontSize: "13px",
    color: "#334155",
  },
  labelOrange: { color: "#ea580c", fontWeight: "bold" },
  labelGreen: { color: "#16a34a", fontWeight: "bold" },
  labelBlue: { color: "#2563eb", fontWeight: "bold" },
  skeleton: {
    padding: "40px",
    textAlign: "center",
    color: "#94a3b8",
    fontStyle: "italic",
  },
  tableScroll: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  th: {
    textAlign: "left",
    fontSize: "12px",
    textTransform: "uppercase",
    color: "#64748b",
    padding: "12px 8px",
    borderBottom: "2px solid #f1f5f9",
  },
  td: {
    padding: "12px 8px",
    fontSize: "14px",
    color: "#1e293b",
    borderBottom: "1px solid #f1f5f9",
  },
};

export default PerformanceTest;