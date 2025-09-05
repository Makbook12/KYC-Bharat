import React from "react";
import { useNavigate } from "react-router-dom";

function KYCSelectionScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: 20 }}>
      <h2>Select KYC Type</h2>
      <button onClick={() => navigate("/document-upload")}>Digilocker</button>
      <button onClick={() => navigate("/document-upload")}>Document (Aadhaar, PAN, etc.)</button>
    </div>
  );
}

export default KYCSelectionScreen;