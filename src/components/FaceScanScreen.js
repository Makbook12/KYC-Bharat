import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function FaceScanScreen() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [captured, setCaptured] = useState(false);

  React.useEffect(() => {
    // Request webcam access
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        alert("Could not access webcam.");
      });
    // Cleanup: stop webcam on unmount
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      setCaptured(true);
    }
  };

  const handleFinish = () => {
    if (captured) {
      // You can add upload logic here
      navigate("/success");
    } else {
      alert("Please capture your face first.");
    }
  };

  return (
    <div className="screen-container">
      <h2>Face Scan (Liveness Check)</h2>
      <div style={{ margin: "20px 0" }}>
        <video ref={videoRef} autoPlay style={{ width: "100%", maxWidth: 320, borderRadius: 8 }} />
        <canvas ref={canvasRef} style={{ display: captured ? "block" : "none", width: "100%", maxWidth: 320, marginTop: 10, borderRadius: 8 }} />
      </div>
      {!captured ? (
        <button onClick={handleCapture}>Capture Face</button>
      ) : (
        <button onClick={handleFinish}>Finish</button>
      )}
    </div>
  );
}

export default FaceScanScreen;