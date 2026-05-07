/**
 * Frontend: Pipeline Builder UI
 * Scenario A: Create and manage filter pipelines
 */

'use client';

import React, { useState } from 'react';

export default function PipelineBuilderPage() {
  const [pipelineName, setPipelineName] = useState('');
  const [pipelineDescription, setPipelineDescription] = useState('');
  const [steps, setSteps] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [filterParameters, setFilterParameters] = useState({});
  const [saveStatus, setSaveStatus] = useState('');
  const [createdPipelineId, setCreatedPipelineId] = useState('');

  const availableFilters = [
    { id: 'grayscale', name: 'Grayscale', icon: '⚫', description: 'Convert to black and white' },
    { id: 'blur', name: 'Blur', icon: '💨', description: 'Soft focus effect' },
    { id: 'brightness', name: 'Brightness', icon: '☀️', description: 'Adjust brightness levels' },
    { id: 'contrast', name: 'Contrast', icon: '◆', description: 'Enhance contrast' },
    { id: 'saturate', name: 'Saturate', icon: '🎨', description: 'Boost color saturation' },
    { id: 'sepia', name: 'Sepia', icon: '📷', description: 'Vintage sepia tone' },
    { id: 'invert', name: 'Invert', icon: '🔄', description: 'Invert colors' }
  ];

  const handleAddStep = () => {
    if (selectedFilter) {
      const filter = availableFilters.find(f => f.id === selectedFilter);
      setSteps([
        ...steps,
        {
          order: steps.length + 1,
          filterId: filter.id,
          filterName: filter.name,
          filterIcon: filter.icon,
          parameters: filterParameters
        }
      ]);
      setSelectedFilter('');
      setFilterParameters({});
    }
  };

  const handleRemoveStep = (index) => {
    setSteps(steps.filter((_, i) => i !== index).map((step, i) => ({
      ...step,
      order: i + 1
    })));
  };

  const handleMoveUp = (index) => {
    if (index > 0) {
      const newSteps = [...steps];
      [newSteps[index - 1], newSteps[index]] = [newSteps[index], newSteps[index - 1]];
      setSteps(newSteps.map((step, i) => ({...step, order: i + 1})));
    }
  };

  const handleMoveDown = (index) => {
    if (index < steps.length - 1) {
      const newSteps = [...steps];
      [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
      setSteps(newSteps.map((step, i) => ({...step, order: i + 1})));
    }
  };

  const handleSavePipeline = async () => {
    if (!pipelineName || steps.length === 0) {
      setSaveStatus('error');
      return;
    }

    try {
      const response = await fetch('/api/pipelines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: pipelineName,
          description: pipelineDescription,
          steps
        })
      });

      const data = await response.json();
      if (response.ok && data.pipeline?.id) {
        setCreatedPipelineId(data.pipeline.id);
        setSaveStatus('success');
        setTimeout(() => {
          setPipelineName('');
          setPipelineDescription('');
          setSteps([]);
          setSaveStatus('');
        }, 2000);
      } else {
        setSaveStatus('error');
        console.error('Pipeline save failed response:', data);
      }
    } catch (error) {
      console.error('Error saving pipeline:', error);
      setSaveStatus('error');
    }
  };

  return (
    <div className="pipeline-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>🔗 Pipeline Builder</h1>
          <p className="page-subtitle">Create custom filter chains by combining filters in sequence</p>
          {createdPipelineId && (
            <div className="success-message">
              <strong>Pipeline created:</strong> {createdPipelineId}
            </div>
          )}
        </div>

        <div className="grid grid-2">
          {/* Pipeline Configuration */}
          <div className="panel">
            <div className="panel-header">
              <h2>📋 Pipeline Configuration</h2>
            </div>
            <div className="panel-body">
              <div className="form-group">
                <label htmlFor="name">Pipeline Name</label>
                <input
                  id="name"
                  type="text"
                  value={pipelineName}
                  onChange={(e) => setPipelineName(e.target.value)}
                  placeholder="e.g., Professional Editing"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="desc">Description</label>
                <textarea
                  id="desc"
                  value={pipelineDescription}
                  onChange={(e) => setPipelineDescription(e.target.value)}
                  placeholder="Describe what this pipeline does..."
                  rows="3"
                  className="form-input"
                />
              </div>

              <div className="info-box">
                <h4>💡 Pipeline Tips</h4>
                <ul>
                  <li>Order matters - filters apply sequentially</li>
                  <li>Start with enhancement (brightness/contrast)</li>
                  <li>End with style (sepia/invert)</li>
                  <li>Test with sample images first</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Filter Library */}
          <div className="panel">
            <div className="panel-header">
              <h2>🎨 Filter Library</h2>
            </div>
            <div className="panel-body">
              <div className="form-group">
                <label htmlFor="filter">Select Filter</label>
                <select 
                  id="filter"
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="form-select"
                >
                  <option value="">Choose a filter to add...</option>
                  {availableFilters.map((filter) => (
                    <option key={filter.id} value={filter.id}>
                      {filter.icon} {filter.name} - {filter.description}
                    </option>
                  ))}
                </select>
              </div>

              <button 
                onClick={handleAddStep}
                disabled={!selectedFilter}
                className="btn btn-primary btn-block"
              >
                ➕ Add to Pipeline
              </button>

              <div className="filter-grid">
                <h4>Available Filters</h4>
                <div className="mini-grid">
                  {availableFilters.map((filter) => (
                    <div key={filter.id} className="filter-badge">
                      <span className="filter-icon">{filter.icon}</span>
                      <span className="filter-mini-name">{filter.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline Preview */}
        <div className="panel" style={{marginTop: '2rem'}}>
          <div className="panel-header">
            <h2>🔀 Pipeline Steps ({steps.length})</h2>
            {steps.length > 0 && (
              <span className="badge" style={{backgroundColor: '#10b981'}}>
                Ready to use
              </span>
            )}
          </div>
          <div className="panel-body">
            {steps.length === 0 ? (
              <div className="empty-state">
                <p className="empty-icon">🎯</p>
                <p className="empty-text">No filters added yet</p>
                <p className="empty-help">Add filters from the library to create your pipeline</p>
              </div>
            ) : (
              <div className="pipeline-flow">
                {steps.map((step, index) => (
                  <div key={index} className="flow-item">
                    <div className="step-card">
                      <div className="step-header">
                        <span className="step-number">{step.order}</span>
                        <span className="step-icon">{step.filterIcon}</span>
                        <span className="step-name">{step.filterName}</span>
                        <div className="step-actions">
                          <button 
                            className="icon-btn"
                            onClick={() => handleMoveUp(index)}
                            disabled={index === 0}
                            title="Move up"
                          >
                            ↑
                          </button>
                          <button 
                            className="icon-btn"
                            onClick={() => handleMoveDown(index)}
                            disabled={index === steps.length - 1}
                            title="Move down"
                          >
                            ↓
                          </button>
                          <button 
                            className="icon-btn delete"
                            onClick={() => handleRemoveStep(index)}
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    </div>
                    {index < steps.length - 1 && <div className="flow-arrow">↓</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Save Section */}
        {steps.length > 0 && (
          <div className="save-section">
            <button 
              onClick={handleSavePipeline}
              className="btn btn-primary btn-lg"
            >
              💾 Save Pipeline
            </button>
            
            {saveStatus === 'success' && (
              <div className="alert alert-success">
                ✓ Pipeline saved successfully!
              </div>
            )}
            
            {saveStatus === 'error' && (
              <div className="alert alert-error">
                ✕ Failed to save. Please check your input.
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .pipeline-page {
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

        .form-input[type="textarea"] {
          resize: vertical;
          font-family: inherit;
        }

        .info-box {
          background-color: #f0f9ff;
          border: 1px solid #bfdbfe;
          border-radius: 6px;
          padding: 1rem;
          margin-top: 1rem;
        }

        .info-box h4 {
          margin: 0 0 0.5rem 0;
          color: #1e40af;
          font-size: 0.9rem;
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

        .btn-block {
          width: 100%;
          margin-bottom: 1rem;
        }

        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.1rem;
        }

        .filter-grid {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e5e7eb;
        }

        .filter-grid h4 {
          margin: 0 0 1rem 0;
          color: #374151;
        }

        .mini-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
          gap: 0.75rem;
        }

        .filter-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          background-color: #f3f4f6;
          border-radius: 6px;
          text-align: center;
          cursor: default;
        }

        .filter-icon {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }

        .filter-mini-name {
          font-size: 0.75rem;
          color: #6b7280;
          font-weight: 500;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 2rem;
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

        .pipeline-flow {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .flow-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .step-card {
          width: 100%;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border: 2px solid #0066cc;
          border-radius: 8px;
          padding: 1rem;
          transition: all 0.2s;
        }

        .step-card:hover {
          box-shadow: 0 4px 12px rgba(0, 102, 204, 0.15);
        }

        .step-header {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .step-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background-color: #0066cc;
          color: white;
          border-radius: 50%;
          font-weight: 700;
          flex-shrink: 0;
        }

        .step-icon {
          font-size: 1.5rem;
        }

        .step-name {
          font-weight: 600;
          color: #1f2937;
          flex: 1;
        }

        .step-actions {
          display: flex;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .icon-btn {
          background: white;
          border: 1px solid #e5e7eb;
          width: 32px;
          height: 32px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          font-weight: 600;
          color: #6b7280;
        }

        .icon-btn:hover:not(:disabled) {
          background-color: #f3f4f6;
          border-color: #0066cc;
          color: #0066cc;
        }

        .icon-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .icon-btn.delete {
          color: #ef4444;
        }

        .icon-btn.delete:hover:not(:disabled) {
          background-color: #fee2e2;
          border-color: #ef4444;
        }

        .flow-arrow {
          color: #0066cc;
          font-size: 1.5rem;
          padding: 0.5rem 0;
          font-weight: bold;
        }

        .save-section {
          margin-top: 2rem;
          text-align: center;
        }

        .alert {
          margin-top: 1rem;
          padding: 1rem;
          border-radius: 6px;
          animation: slideIn 0.3s ease-out;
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

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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

          .step-header {
            flex-wrap: wrap;
          }

          .step-actions {
            margin-top: 0.5rem;
            width: 100%;
            justify-content: flex-end;
          }
        }
      `}</style>
    </div>
  );
}
