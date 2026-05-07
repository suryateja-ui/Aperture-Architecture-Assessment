'use client';

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Professional Image Processing<br />
              <span className="gradient-text">at Scale</span>
            </h1>
            <p className="hero-subtitle">
              Transform images with enterprise-grade filters, custom pipelines, and intelligent processing workflows.
            </p>
            <div className="hero-buttons">
              <a href="/bulk-processing" className="btn btn-primary">
                Get Started →
              </a>
              <a href="#features" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">7+</div>
              <div className="stat-label">Built-in Filters</div>
            </div>
            <div className="stat">
              <div className="stat-value">1K+</div>
              <div className="stat-label">Images/Minute</div>
            </div>
            <div className="stat">
              <div className="stat-value">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need for professional image processing</p>
          </div>

          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Single Image Processing</h3>
              <p>Apply filters to individual images with real-time preview and instant results.</p>
              <a href="/process" className="feature-link">Get Started →</a>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Bulk Processing</h3>
              <p>Process hundreds of images at once via ZIP, S3, or URL with custom pipelines.</p>
              <a href="/bulk-processing" className="feature-link">Learn More →</a>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3>Pipeline Builder</h3>
              <p>Create sophisticated filter chains by combining filters in any order.</p>
              <a href="/pipeline-builder" className="feature-link">Build Now →</a>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Filter Marketplace</h3>
              <p>Discover and subscribe to premium filters created by the community.</p>
              <a href="/marketplace" className="feature-link">Browse →</a>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👨‍💻</div>
              <h3>Developer Portal</h3>
              <p>Create and publish your own filters. Earn revenue from your innovations.</p>
              <a href="/developer" className="feature-link">Publish →</a>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics</h3>
              <p>Track usage, performance metrics, and detailed insights for all your jobs.</p>
              <a href="/analytics" className="feature-link">View →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="usecases-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Enterprise Use Cases</h2>
            <p className="section-subtitle">Real-world scenarios powered by Aperture</p>
          </div>

          <div className="grid grid-2">
            <div className="usecase-card">
              <div className="usecase-badge">Scenario A</div>
              <h3>Enterprise Bulk Processing</h3>
              <p className="usecase-description">
                Apply multi-step filter pipelines to hundreds of photos simultaneously with enterprise-grade reliability.
              </p>
              <ul className="usecase-list">
                <li>✓ Large-scale uploads via ZIP, S3, or batch URLs</li>
                <li>✓ Asynchronous job queuing and processing</li>
                <li>✓ Custom filter pipelines with multiple steps</li>
                <li>✓ Retry logic and fault tolerance</li>
                <li>✓ Progress tracking and job cancellation</li>
              </ul>
            </div>

            <div className="usecase-card">
              <div className="usecase-badge">Scenario B</div>
              <h3>Third-Party Filter Marketplace</h3>
              <p className="usecase-description">
                Platform where developers create, sell, and earn from custom filters in a secure sandbox environment.
              </p>
              <ul className="usecase-list">
                <li>✓ Secure code sandboxing for third-party filters</li>
                <li>✓ Marketplace for discovery and subscription</li>
                <li>✓ Developer portal with analytics and revenue tracking</li>
                <li>✓ API contracts and versioning</li>
                <li>✓ Billing and revenue share integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Images?</h2>
            <p>Start processing images with powerful filters today.</p>
            <a href="/bulk-processing" className="btn btn-primary">
              Start Processing →
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        .home-page {
          width: 100%;
        }

        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%);
          color: white;
          padding: 4rem 0;
        }

        .hero-section .container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .hero-content h1 {
          font-size: 3.5rem;
          line-height: 1.2;
          margin-bottom: 1rem;
          font-weight: 700;
        }

        .gradient-text {
          background: linear-gradient(135deg, #10b981, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          opacity: 0.95;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .hero-buttons .btn {
          font-weight: 600;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .stat {
          text-align: center;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          backdrop-filter: blur(10px);
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.9;
        }

        /* Features Section */
        .features-section {
          padding: 4rem 0;
          background-color: #f9fafb;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .feature-card {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          transition: all 0.3s;
          text-align: center;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          border-color: #0066cc;
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .feature-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          color: #1f2937;
        }

        .feature-card p {
          color: #6b7280;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .feature-link {
          color: #0066cc;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }

        .feature-link:hover {
          color: #0052a3;
        }

        /* Use Cases Section */
        .usecases-section {
          padding: 4rem 0;
        }

        .usecase-card {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          position: relative;
          overflow: hidden;
        }

        .usecase-badge {
          display: inline-block;
          background: #0066cc;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .usecase-card h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #1f2937;
        }

        .usecase-description {
          color: #6b7280;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .usecase-list {
          list-style: none;
          padding: 0;
        }

        .usecase-list li {
          color: #4b5563;
          padding: 0.5rem 0;
          border-bottom: 1px solid #f3f4f6;
        }

        .usecase-list li:last-child {
          border-bottom: none;
        }

        /* CTA Section */
        .cta-section {
          background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%);
          color: white;
          padding: 4rem 0;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .cta-content p {
          font-size: 1.1rem;
          opacity: 0.95;
          margin-bottom: 2rem;
        }

        @media (max-width: 768px) {
          .hero-section .container {
            grid-template-columns: 1fr;
          }

          .hero-content h1 {
            font-size: 2rem;
          }

          .hero-stats {
            grid-template-columns: 1fr;
          }

          .cta-content h2 {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </div>
  );
}
