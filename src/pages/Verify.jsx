import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { isAuthenticated, getAuthHeader } from "../services/auth";
import "./Verify.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Verify = () => {
  // Check if user is authenticated
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleVerify = async () => {
    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setResult(null);

      const response = await axios.post(
        `${API_URL}/verify`,
        formData,
        { 
          headers: { 
            "Content-Type": "multipart/form-data",
            ...getAuthHeader()
          } 
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      setResult({
        success: false,
        verified: false,
        error: "Failed to verify document. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleClose = () => {
    setResult(null);
    setFile(null);
  };

  return (
    <div className="verify-page">
      <div className="verify-container">
        <header className="verify-header">
          <h1 className="verify-title">Verify Document</h1>
          <p className="verify-description">
            Upload your document to verify its authenticity on the blockchain
          </p>
        </header>

        <div className="verify-content">
          {!result && (
            <>
              <div 
                className={`upload-area ${dragActive ? 'drag-active' : ''} ${file ? 'has-file' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input').click()}
              >
            <input
              id="file-input"
              type="file"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            
            {!file ? (
              <>
                <svg className="upload-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <p className="upload-text">Click to upload or drag and drop</p>
                <p className="upload-hint">PDF, DOC, DOCX, TXT, or images</p>
              </>
            ) : (
              <div className="file-info">
                <svg className="file-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <polyline points="13 2 13 9 20 9" />
                </svg>
                <div className="file-details">
                  <p className="file-name">{file.name}</p>
                  <p className="file-size">{formatFileSize(file.size)}</p>
                </div>
              </div>
            )}
          </div>

          <button 
            className="verify-button" 
            onClick={handleVerify} 
            disabled={!file || loading}
          >
            {loading ? 'Verifying…' : 'Verify Document'}
          </button>
            </>
          )}

          {result && (
            <div className={`result-card ${result.verified ? 'verified' : 'not-verified'}`}>
              <div className="result-header">
                {result.verified ? (
                  <>
                    <svg className="result-icon verified-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <h3 className="result-title">Document Verified</h3>
                  </>
                ) : (
                  <>
                    <svg className="result-icon error-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                    <h3 className="result-title">Verification Failed</h3>
                  </>
                )}
              </div>

              <p className="result-message">
                {result.message || (result.verified ? "This document exists on the blockchain" : "This document was not found")}
              </p>

              <div className="result-details">
                <div className="detail-row">
                  <span className="detail-label">Document Hash</span>
                  <code className="detail-value hash-value">{result.hash}</code>
                </div>

                {result.blockchainEnabled !== undefined && (
                  <div className="detail-row">
                    <span className="detail-label">Network</span>
                    <span className="detail-value">
                      {result.blockchainEnabled ? 'Sepolia Testnet' : 'Not Connected'}
                    </span>
                  </div>
                )}

                {result.verified && (
                  <div className="detail-row">
                    <span className="detail-label">Status</span>
                    <span className="status-badge verified-badge">Verified</span>
                  </div>
                )}
              </div>

              {!result.verified && (
                <div className="error-info">
                  <p className="error-text">Possible reasons:</p>
                  <ul className="error-list">
                    <li>Document has never been uploaded to the blockchain</li>
                    <li>Document has been modified or tampered with</li>
                    <li>File content does not match registered hash</li>
                  </ul>
                </div>
              )}
              
              <button className={`close-button ${result.verified ? '' : 'error-close'}`} onClick={handleClose}>
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verify;
