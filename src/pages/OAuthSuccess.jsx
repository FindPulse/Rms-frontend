import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function OAuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Could read cookie or call backend to verify tokens
    console.log("OAuth success! Tokens should be set in cookies.");

    // Redirect to dashboard after a short delay
    setTimeout(() => navigate("/dashboard"), 1500);
  }, [navigate]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Google account connected successfully!</h2>
      <p>Redirecting to dashboard...</p>
    </div>
  );
}

export default OAuthSuccess;
