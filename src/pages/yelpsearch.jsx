import { useState } from "react";

export default function SearchYelp() {
  const [term, setTerm] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState([]);

  const searchYelp = async () => {
    const res = await fetch(
      `http://localhost:8000/search?term=${term}&location=${location}`
    );

    const data = await res.json();
    setResults(data.businesses || []);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Search Business on Yelp</h2>

      <input
        placeholder="Business name e.g. Starbucks"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        placeholder="Location e.g. Los Angeles"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button
        onClick={searchYelp}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Search
      </button>

      <div style={{ marginTop: "30px" }}>
        {results.map((b) => (
          <div
            key={b.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h3>{b.name}</h3>
            <p>{b.location?.address1}</p>
            <p>Rating: {b.rating} ⭐</p>
            <a href={b.url} target="_blank" rel="noreferrer">
              View on Yelp
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
