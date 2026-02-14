import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../services/auth";
import UploadForm from "../components/UploadForm";
import "./Upload.css";

const Upload = () => {
  // Check if user is authenticated
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="upload-page">
      <div className="upload-container">
        <header className="upload-header">
          <h1 className="upload-title">Upload Document</h1>
          <p className="upload-description">
            Securely register your document on the blockchain
          </p>
        </header>

        <div className="upload-content">
          <UploadForm />
        </div>
      </div>
    </div>
  );
};

export default Upload;
