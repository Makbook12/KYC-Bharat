import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OnboardingScreen from "./components/OnboardingScreen";
import KYCSelectionScreen from "./components/KYCSelectionScreen";
import DocumentUploadScreen from "./components/DocumentUploadScreen";
import FaceScanScreen from "./components/FaceScanScreen";
import SuccessScreen from "./components/SuccessScreen";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OnboardingScreen />} />
        <Route path="/kyc-selection" element={<KYCSelectionScreen />} />
        <Route path="/document-upload" element={<DocumentUploadScreen />} />
        <Route path="/face-scan" element={<FaceScanScreen />} />
        <Route path="/success" element={<SuccessScreen />} />
      </Routes>
    </Router>
  );
}

export default App;