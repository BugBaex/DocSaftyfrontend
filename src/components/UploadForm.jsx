import { useState } from "react";
import axios from "axios";
import { getAuthHeader } from "../services/auth";
import "./UploadForm.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setResult(null);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a document to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setResult(null);

      const response = await axios.post(
        `${API_URL}/upload`,
        formData,
        {
          headers: { 
            "Content-Type": "multipart/form-data",
            ...getAuthHeader()
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.data?.error || "Failed to upload document. Please try again.";
      setResult({
        success: false,
        error: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setResult(null);
    setFile(null);
  };

  return (
    <div className="upload-form-container">
      {!result && (
        <div
          className={`upload-drop-zone ${dragActive ? "drag-active" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
        <input
          type="file"
          id="file-upload"
          className="file-input"
          onChange={handleChange}
        />
        
        <label htmlFor="file-upload" className="upload-label">
          <svg
            className="upload-icon"
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>

          <div className="upload-text">
            <p className="upload-primary">
              {dragActive ? "Drop document here" : "Drag & drop document here"}
            </p>
            <p className="upload-secondary">or click to browse</p>
          </div>
        </label>
        </div>
      )}

      {file && !result && (
        <div className="file-info">
          <div className="file-details">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
              <polyline points="13 2 13 9 20 9" />
            </svg>
            <div className="file-meta">
              <p className="file-name">{file.name}</p>
              <p className="file-size">{formatFileSize(file.size)}</p>
            </div>
          </div>

          <button
            className="upload-button"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? (
              <>
                <svg
                  className="spinner"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Uploading...
              </>
            ) : (
              <>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload to Blockchain
              </>
            )}
          </button>
        </div>
      )}

      {result && (
        <div className={`result-card ${result.success ? "success" : "error"}`}>
          <div className="result-header">
            {result.success ? (
              <>
                <svg
                  className="result-icon success-icon"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <h3 className="result-title">
                  {result.alreadyExists ? "Document Already Exists" : "Upload Successful!"}
                </h3>
              </>
            ) : (
              <>
                <svg
                  className="result-icon error-icon"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <h3 className="result-title">Upload Failed</h3>
              </>
            )}
          </div>

          {result.success ? (
            <div className="result-details">
              <div className="result-item">
                <span className="result-label">Document Hash (SHA-256)</span>
                <code className="result-value hash-value">{result.hash}</code>
              </div>

              {result.transactionHash && (
                <div className="result-item">
                  <span className="result-label">Transaction Hash</span>
                  <code className="result-value">{result.transactionHash}</code>
                </div>
              )}

              {result.alreadyExists && (
                <div className="warning-message">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  <span>This document was previously registered on the blockchain.</span>
                </div>
              )}

              {result.blockchainEnabled !== undefined && (
                <div className="status-badge">
                  {result.blockchainEnabled ? (
                    <span className="status-enabled">✓ Blockchain Enabled</span>
                  ) : (
                    <span className="status-disabled">⚠ Blockchain Not Configured</span>
                  )}
                </div>
              )}
              
              <button className="close-button" onClick={handleClose}>
                Close
              </button>
            </div>
          ) : (
            <div className="error-details">
              <p>{result.error || "An error occurred during upload"}</p>
              <button className="close-button error-close" onClick={handleClose}>
                Close
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadForm;
