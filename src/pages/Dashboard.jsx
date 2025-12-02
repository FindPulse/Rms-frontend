import React, { useState } from "react";

export default function Dashboard() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // Yelp search fields
  const [term, setTerm] = useState("");
  const [loc, setLoc] = useState("");
  const [yelpResults, setYelpResults] = useState([]);
  const [searching, setSearching] = useState(false);

  // Demo user ID
  const [userId] = useState("user123");

  // --- Google Connect ---
  const connectGoogle = () => {
    window.location.href = "http://localhost:8000/connect_google";
  };

  // --- Yelp Search ---
  const searchYelp = async () => {
    if (!term || !loc) {
      alert("Please enter business name and location");
      return;
    }

    setSearching(true);

    try {
      const res = await fetch(
        `http://localhost:8000/yelp/search?term=${term}&location=${loc}`
      );
      const data = await res.json();
      setYelpResults(data.businesses || []);
    } catch (err) {
      console.error("Yelp search error:", err);
    } finally {
      setSearching(false);
    }
  };

  // --- Yelp Business Authenticate ---
  const authenticateBusiness = async (business) => {
    let email = business.email;
    if (!email) {
      email = prompt(
        "Enter your business email for verification (required to authenticate):"
      );
      if (!email) return;
    }

    try {
      const res = await fetch("http://localhost:8000/yelpverify/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          business_id: business.id,
          email: email,
        }),
      });

      const data = await res.json();
      alert(
        `Verification email sent! (Demo token: ${data.token}, check backend console for link)`
      );
    } catch (err) {
      console.error("Error requesting verification:", err);
    }
  };

  // --- Fetch Verified Reviews ---
  const fetchVerifiedReviews = async (business) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:8000/yelpverify/${business.id}/reviews?user_id=${userId}`
      );
      if (!res.ok) {
        const err = await res.json();
        alert(err.detail || "Not authorized to view reviews");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setReviews(data || []);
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
        <p style={styles.subtitle}>Manage your business reviews easily.</p>

        {/* Action Cards */}
        <div style={styles.cards}>
          {/* Google Connect */}
          <div style={styles.card}>
            <h3>Connect Google Business</h3>
            <p>Sync your Google Business Profile in one click.</p>
            <button style={styles.btnPrimary} onClick={connectGoogle}>
              Connect Google
            </button>
          </div>

          {/* Yelp Search & Authenticate */}
          <div style={styles.card}>
            <h3>Search Yelp Business</h3>
            <p>Enter business name and location to search.</p>

            <input
              placeholder="Business name"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              style={styles.input}
            />

            <input
              placeholder="Location"
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
              style={styles.input}
            />

            <button style={styles.btnPrimary} onClick={searchYelp}>
              {searching ? "Searching..." : "Search Yelp"}
            </button>

            {/* Yelp Results */}
            <div style={{ marginTop: "15px" }}>
              {yelpResults.map((b) => (
                <div key={b.id} style={styles.yelpItem}>
                  <img
                    src={b.image_url}
                    alt="biz"
                    style={{ width: "70px", height: "70px", borderRadius: "8px" }}
                  />
                  <div style={{ marginLeft: "10px" }}>
                    <strong>{b.name}</strong>
                    <p style={{ margin: "5px 0" }}>
                      ⭐ {b.rating} | {b.review_count} reviews
                    </p>
                    <p style={{ margin: 0 }}>
                      {b.location?.display_address?.join(", ") || "N/A"}
                    </p>
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "#2563eb", fontSize: "14px" }}
                    >
                      View on Yelp →
                    </a>
                    <div style={{ marginTop: "6px" }}>
                      <button
                        style={styles.btnSecondary}
                        onClick={() => authenticateBusiness(b)}
                      >
                        Authenticate Business
                      </button>
                      <button
                        style={{ ...styles.btnSecondary, marginLeft: "8px" }}
                        onClick={() => fetchVerifiedReviews(b)}
                      >
                        Fetch Reviews
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
                  <strong>{r.user || r.author}</strong>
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
  sidebar: {
    width: "260px",
    background: "#111827",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },
  logo: { fontSize: "22px", marginBottom: "40px", fontWeight: 700 },
  menu: { display: "flex", flexDirection: "column", gap: "12px" },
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
  main: { flex: 1, padding: "30px 40px", overflowY: "auto" },
  heading: { fontSize: "28px", marginBottom: "6px" },
  subtitle: { color: "#6b7280", marginBottom: "25px" },
  cards: { display: "flex", gap: "20px", marginBottom: "40px" },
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
    padding: "6px 12px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "12px",
  },
  input: {
    width: "80%",
    padding: "8px",
    marginBottom: "8px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
  },
  yelpItem: {
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #e5e7eb",
    padding: "10px 0",
  },
  reviewSection: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.05)",
  },
  loading: { color: "#2563eb" },
  noData: { color: "#6b7280" },
  reviewCard: { borderBottom: "1px solid #e5e7eb", padding: "12px 0" },
  reviewHeader: { display: "flex", justifyContent: "space-between", marginBottom: "5px" },
};
