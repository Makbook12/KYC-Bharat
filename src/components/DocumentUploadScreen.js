import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function DocumentUploadScreen() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleNext = () => {
    if (selectedFile) {
      // You can add upload logic here (e.g., send to server)
      navigate("/face-scan");
    } else {
      alert("Please select a document to upload.");
    }
  };

  return (
    <div className="screen-container">
      <h2>Upload your document</h2>
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileChange}
        style={{ margin: "20px 0" }}
      />
      {selectedFile && (
        <div>
          <strong>Selected file:</strong> {selectedFile.name}
        </div>
      )}
      <button onClick={handleNext}>Next: Face Scan</button>
    </div>
  );
}

export default DocumentUploadScreen;