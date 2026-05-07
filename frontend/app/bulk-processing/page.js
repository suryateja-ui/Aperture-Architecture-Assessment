/**
 * Frontend: Bulk Processing UI Components
 * Scenario A: Bulk Processing Pipeline
 */

'use client';

import React, { useState, useEffect } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function BulkProcessingPage() {
  const [jobId, setJobId] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploadMethod, setUploadMethod] = useState('s3');
  const [pipelineId, setPipelineId] = useState('');
  const [pipelines, setPipelines] = useState([]);
  const [jobError, setJobError] = useState(null);
  const [s3Bucket, setS3Bucket] = useState('');
  const [s3Prefix, setS3Prefix] = useState('');
  const [imageUrls, setImageUrls] = useState('');
  const [images, setImages] = useState([]);
  const [jobStatus, setJobStatus] = useState('idle');
  const [imageCount, setImageCount] = useState(0);

  useEffect(() => {
    const loadPipelines = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/pipelines`);
        const data = await response.json();
        setPipelines(data.pipelines || []);
      } catch (error) {
        console.error('Failed to load pipelines:', error);
      }
    };

    loadPipelines();
  }, []);

  useEffect(() => {
    if (!pipelineId && pipelines.length === 1) {
      setPipelineId(pipelines[0].id);
    }
  }, [pipelines, pipelineId]);

  const handleFilesSelected = async (files) => {
    const selectedFiles = Array.from(files).filter((file) => file.type.startsWith('image/'));
    const loadedImages = await Promise.all(
      selectedFiles.map((file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
      )
    );
    setImages(loadedImages);
  };

  const handleCreateJob = async () => {
    try {
      setJobError(null);

      const payload = {
        pipelineId,
        uploadMethod
      };

      if (uploadMethod === 'direct') {
        payload.images = images;
      }

      if (uploadMethod === 's3') {
        payload.s3Bucket = s3Bucket;
        payload.s3Prefix = s3Prefix;
      }

      if (uploadMethod === 'url') {
        payload.imageUrls = imageUrls
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);
      }

      const response = await fetch(`${API_BASE}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Job creation failed');
      }

      setJobId(data.job.id);
      setJobStatus('processing');
      monitorJobProgress(data.job.id);
    } catch (error) {
      console.error('Error creating job:', error);
      setJobError(error.message);
      alert(`Failed to create job: ${error.message}`);
    }
  };

  const monitorJobProgress = async (id) => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`${API_BASE}/api/jobs/${id}/progress`);
        const data = await response.json();

        setProgress(data.progress.percentage);
        setImageCount(data.progress.processed || 0);

        if (data.status === 'failed') {
          setJobError(data.errors?.map((err) => err.message).join('; ') || 'Job failed during processing');
        }

        if (data.status === 'completed' || data.status === 'failed') {
          setJobStatus(data.status);
          clearInterval(interval);
        }
      } catch (error) {
        console.error('Error fetching progress:', error);
      }
    }, 2000);
  };

  const getStatusColor = () => {
    switch(jobStatus) {
      case 'processing': return '#3b82f6';
      case 'completed': return '#10b981';
      case 'failed': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = () => {
    switch(jobStatus) {
      case 'processing': return '⏳';
      case 'completed': return '✓';
      case 'failed': return '✕';
      default: return '○';
    }
  };

  return (
    <div className="bulk-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Bulk Image Processing</h1>
          <p className="page-subtitle">Process hundreds of images with custom filter pipelines</p>
        </div>

        <div className="grid grid-2">
          {/* Job Creation Panel */}
          <div className="panel">
            <div className="panel-header">
              <h2>📤 Create Processing Job</h2>
              <span className="badge">Scenario A</span>
            </div>
            <div className="panel-body">
              <div className="form-group">
                <label htmlFor="pipeline">Pipeline</label>
                {pipelines.length > 0 ? (
                  <select
                    id="pipeline"
                    value={pipelineId}
                    onChange={(e) => setPipelineId(e.target.value)}
                    className="form-select"
                  >
                    <option value="">Select a pipeline...</option>
                    {pipelines.map((pipeline) => (
                      <option key={pipeline.id} value={pipeline.id}>
                        {pipeline.name} ({pipeline.id})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="pipeline"
                    type="text"
                    value={pipelineId}
                    onChange={(e) => setPipelineId(e.target.value)}
                    placeholder="Enter your pipeline ID"
                    className="form-input"
                  />
                )}
                <p className="form-help">
                  {pipelines.length > 0
                    ? 'Pick an existing pipeline from your account.'
                    : 'Create a pipeline in Pipeline Builder first, then paste the ID here.'}
                </p>
              </div>

              <div className="form-group">
                <label htmlFor="upload-method">Upload Method</label>
                <select 
                  id="upload-method"
                  value={uploadMethod} 
                  onChange={(e) => setUploadMethod(e.target.value)}
                  className="form-select"
                >
                  <option value="direct">📁 Local Files</option>
                  <option value="s3">☁️ S3 Bucket</option>
                  <option value="url">🔗 URL List</option>
                </select>
              </div>

              {uploadMethod === 'direct' && (
                <div className="form-group">
                  <label htmlFor="image-files">Upload Images</label>
                  <input
                    id="image-files"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleFilesSelected(e.target.files)}
                    className="form-input"
                  />
                  <p className="form-help">
                    {images.length > 0
                      ? `${images.length} image${images.length === 1 ? '' : 's'} selected`
                      : 'Choose one or more image files to upload directly.'}
                  </p>
                </div>
              )}

              {uploadMethod === 's3' && (
                <>
                  <div className="form-group">
                    <label htmlFor="s3-bucket">S3 Bucket</label>
                    <input
                      id="s3-bucket"
                      type="text"
                      value={s3Bucket}
                      onChange={(e) => setS3Bucket(e.target.value)}
                      placeholder="my-bucket-name"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="s3-prefix">S3 Prefix / Folder (optional)</label>
                    <input
                      id="s3-prefix"
                      type="text"
                      value={s3Prefix}
                      onChange={(e) => setS3Prefix(e.target.value)}
                      placeholder="images/batch-1/"
                      className="form-input"
                    />
                  </div>
                </>
              )}

              {uploadMethod === 'url' && (
                <div className="form-group">
                  <label htmlFor="image-urls">Image URLs</label>
                  <textarea
                    id="image-urls"
                    value={imageUrls}
                    onChange={(e) => setImageUrls(e.target.value)}
                    placeholder="https://example.com/image1.jpg\nhttps://example.com/image2.png"
                    className="form-textarea"
                    rows={6}
                  />
                </div>
              )}

              <button 
                onClick={handleCreateJob} 
                disabled={!pipelineId ||
                  (uploadMethod === 's3' && !s3Bucket) ||
                  (uploadMethod === 'url' && !imageUrls.trim()) ||
                  (uploadMethod === 'direct' && images.length === 0)
                }
                className="btn btn-primary btn-block"
              >
                {jobId ? '↺ Create Another Job' : '→ Create Job'}
              </button>

              <div className="info-box">
                <h4>💡 Tips</h4>
                <ul>
                  <li>S3: Ensure bucket and prefix are readable by your AWS credentials</li>
                  <li>URLs: One URL per line, publicly accessible</li>
                  <li>Backend API is called at the configured host via NEXT_PUBLIC_API_URL</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Job Monitoring Panel */}
          <div className="panel">
            <div className="panel-header">
              <h2>📊 Processing Status</h2>
              {jobId && <span className="badge" style={{backgroundColor: getStatusColor()}}>
                {getStatusIcon()} {jobStatus.toUpperCase()}
              </span>}
            </div>
            {jobStatus === 'failed' && jobError && (
              <div className="error-panel">
                <strong>Job failed:</strong> {jobError}
              </div>
            )}
            <div className="panel-body">
              {!jobId ? (
                <div className="empty-state">
                  <p className="empty-icon">🎯</p>
                  <p className="empty-text">No active job</p>
                  <p className="empty-help">Create a job to see processing status</p>
                </div>
              ) : (
                <>
                  <div className="job-info">
                    <div className="info-item">
                      <span className="info-label">Job ID</span>
                      <code className="info-value">{jobId}</code>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Status</span>
                      <span className="info-value" style={{color: getStatusColor()}}>
                        {jobStatus.charAt(0).toUpperCase() + jobStatus.slice(1)}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Progress</span>
                      <span className="info-value">{progress}%</span>
                    </div>
                    {imageCount > 0 && (
                      <div className="info-item">
                        <span className="info-label">Processed</span>
                        <span className="info-value">{imageCount} images</span>
                      </div>
                    )}
                  </div>

                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${progress}%`,
                          backgroundColor: getStatusColor()
                        }}
                      >
                      </div>
                    </div>
                    <p className="progress-text">{progress}% Complete</p>
                  </div>

                  {jobStatus === 'processing' && (
                    <button 
                      onClick={() => fetch(`${API_BASE}/api/jobs/${jobId}`, { method: 'DELETE' })}
                      className="btn btn-secondary btn-block"
                    >
                      ✕ Cancel Job
                    </button>
                  )}

                  {jobStatus === 'completed' && (
                    <div className="alert alert-success">
                      ✓ Job completed successfully!
                    </div>
                  )}

                  {jobStatus === 'failed' && (
                    <div className="alert alert-error">
                      ✕ Job failed. Please check logs for details.
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <section className="features-grid">
          <h2>Why Choose Bulk Processing?</h2>
          <div className="grid grid-3">
            <div className="feature-item">
              <div className="feature-number">1</div>
              <h4>🚀 Fast Processing</h4>
              <p>Process 1000s of images simultaneously with intelligent queuing</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">2</div>
              <h4>🔄 Custom Pipelines</h4>
              <p>Chain multiple filters for sophisticated image transformations</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">3</div>
              <h4>📈 Scalable</h4>
              <p>Enterprise-grade infrastructure handles massive workloads</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">4</div>
              <h4>⚙️ Fault Tolerant</h4>
              <p>Automatic retries and error recovery for reliability</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">5</div>
              <h4>📊 Real-time Tracking</h4>
              <p>Monitor progress with live updates and detailed metrics</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">6</div>
              <h4>💾 Multiple Sources</h4>
              <p>Upload from S3 or image URLs for maximum flexibility</p>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .bulk-page {
          min-height: 100vh;
          background-color: #f9fafb;
          padding: 2rem 0;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .page-header h1 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .page-subtitle {
          font-size: 1.1rem;
          color: #6b7280;
        }

        .panel {
          background: white;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .panel-header {
          background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
          padding: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .panel-header h2 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0;
        }

        .badge {
          display: inline-block;
          background: #0066cc;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .panel-body {
          padding: 2rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-input,
        .form-select {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          font-size: 1rem;
          font-family: inherit;
          transition: border-color 0.2s;
        }

        .form-input:focus,
        .form-select:focus {
          outline: none;
          border-color: #0066cc;
          box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
        }

        .form-help {
          font-size: 0.875rem;
          color: #6b7280;
          margin-top: 0.5rem;
        }

        .btn-block {
          width: 100%;
        }

        .info-box {
          background-color: #f0f9ff;
          border: 1px solid #bfdbfe;
          border-radius: 6px;
          padding: 1rem;
          margin-top: 1.5rem;
        }

        .info-box h4 {
          margin: 0 0 0.5rem 0;
          color: #1e40af;
        }

        .info-box ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .info-box li {
          font-size: 0.875rem;
          color: #1e40af;
          padding: 0.25rem 0;
        }

        .empty-state {
          text-align: center;
          padding: 2rem;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .empty-text {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .empty-help {
          color: #6b7280;
          margin: 0;
        }

        .job-info {
          background-color: #f9fafb;
          border-radius: 6px;
          padding: 1rem;
          margin-bottom: 1.5rem;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .info-item:last-child {
          border-bottom: none;
        }

        .info-label {
          font-weight: 600;
          color: #6b7280;
        }

        .info-value {
          color: #1f2937;
          font-weight: 600;
        }

        code {
          background-color: #f3f4f6;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-family: 'Courier New', monospace;
          font-size: 0.875rem;
        }

        .progress-container {
          margin-bottom: 1.5rem;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background-color: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          transition: width 0.3s ease;
          border-radius: 4px;
        }

        .progress-text {
          text-align: center;
          font-size: 0.875rem;
          color: #6b7280;
          margin: 0;
        }

        .alert {
          padding: 1rem;
          border-radius: 6px;
          margin-top: 1rem;
        }

        .alert-success {
          background-color: #d1fae5;
          border: 1px solid #10b981;
          color: #065f46;
        }

        .alert-error {
          background-color: #fee2e2;
          border: 1px solid #ef4444;
          color: #7f1d1d;
        }

        .features-grid {
          margin-top: 4rem;
          padding: 2rem;
          background: white;
          border-radius: 8px;
        }

        .features-grid h2 {
          text-align: center;
          margin-bottom: 2rem;
        }

        .feature-item {
          text-align: center;
          padding: 1.5rem;
        }

        .feature-number {
          display: inline-block;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #0066cc, #0052a3);
          color: white;
          border-radius: 50%;
          line-height: 40px;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .feature-item h4 {
          margin: 0.5rem 0;
          color: #1f2937;
        }

        .feature-item p {
          color: #6b7280;
          margin: 0;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .page-header h1 {
            font-size: 1.75rem;
          }

          .grid-2 {
            grid-template-columns: 1fr;
          }

          .panel-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
