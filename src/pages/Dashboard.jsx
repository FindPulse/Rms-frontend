import React, { useState } from "react";

export default function Dashboard() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  const connectGoogle = () => {
    window.location.href = "http://localhost:8000/connect_google";
  };

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/get-reviews", {
        credentials: "include",
      });
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
    setLoading(false);
  };

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>ReviewSAAS</h2>

        <div style={styles.menu}>
          <button style={styles.menuItemActive}>Dashboard</button>
          <button style={styles.menuItem}>Google Reviews</button>
          <button style={styles.menuItem}>Settings</button>
          <button style={styles.menuItem}>Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <h1 style={styles.heading}>Dashboard</h1>
        <p style={styles.subtitle}>Manage your Google Business reviews easily.</p>

        {/* Action Cards */}
        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>Connect Google Business</h3>
            <p>Sync your Google Business Profile in one click.</p>
            <button style={styles.btnPrimary} onClick={connectGoogle}>
              Connect Google
            </button>
          </div>

          <div style={styles.card}>
            <h3>Fetch Reviews</h3>
            <p>Load customer reviews directly from Google.</p>
            <button style={styles.btnSecondary} onClick={fetchReviews}>
              Load Reviews
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div style={styles.reviewSection}>
          <h2>Reviews</h2>

          {loading && <p style={styles.loading}>Loading reviews...</p>}

          {reviews.length === 0 && !loading ? (
            <p style={styles.noData}>No reviews yet.</p>
          ) : (
            reviews.map((r, i) => (
              <div key={i} style={styles.reviewCard}>
                <div style={styles.reviewHeader}>
                  <strong>{r.author}</strong>
                  <span>⭐ {r.rating}</span>
                </div>
                <p>{r.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ----------------- STYLES ----------------- */

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    background: "#f5f6fa",
    fontFamily: "Inter, Arial, sans-serif",
  },

  /* Sidebar */
  sidebar: {
    width: "260px",
    background: "#111827",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },

  logo: {
    fontSize: "22px",
    marginBottom: "40px",
    fontWeight: 700,
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  menuItem: {
    padding: "12px 16px",
    background: "transparent",
    color: "#9ca3af",
    textAlign: "left",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
  },

  menuItemActive: {
    padding: "12px 16px",
    background: "#1f2937",
    color: "white",
    textAlign: "left",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 600,
  },

  /* Main content */
  main: {
    flex: 1,
    padding: "30px 40px",
    overflowY: "auto",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#6b7280",
    marginBottom: "25px",
  },

  /* Cards */
  cards: {
    display: "flex",
    gap: "20px",
    marginBottom: "40px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.05)",
    flex: 1,
  },

  btnPrimary: {
    marginTop: "10px",
    padding: "10px 18px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },

  btnSecondary: {
    marginTop: "10px",
    padding: "10px 18px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },

  /* Reviews */
  reviewSection: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.05)",
  },

  loading: {
    color: "#2563eb",
  },

  noData: {
    color: "#6b7280",
  },

  reviewCard: {
    borderBottom: "1px solid #e5e7eb",
    padding: "12px 0",
  },

  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "5px",
  },
};
