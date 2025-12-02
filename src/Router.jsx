import React from "react";
import { Routes, Route } from "react-router-dom";

import OAuthSuccess from "./pages/OAuthSuccess";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import Dashboard from "./pages/Dashboard";

function MainRouter() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Google Auth Success */}
      <Route path="/oauth-success" element={<OAuthSuccess />} />

      {/* Optional: separate Yelp search page (if needed) */}
      {/* <Route path="/yelp/search" element={<Dashboard />} /> */}
    </Routes>
  );
}

export default MainRouter;
