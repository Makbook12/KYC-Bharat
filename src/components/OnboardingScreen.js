import React from "react";
import { useNavigate } from "react-router-dom";

function OnboardingScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome to KYC Bharat!</h2>
      <button onClick={() => navigate("/kyc-selection")}>Start KYC</button>
    </div>
  );
}

export default OnboardingScreen;