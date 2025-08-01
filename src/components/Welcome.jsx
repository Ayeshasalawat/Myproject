import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Welcome = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { name } = location.state || {};

  const handleLogout = () => {
    navigate("/login"); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome, {name ? name : "Guest"}!</h1>
      <p>You have successfully signed up.</p>
      <button className="login-button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Welcome;

