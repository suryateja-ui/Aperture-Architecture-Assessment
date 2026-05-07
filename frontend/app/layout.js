import './globals.css'

export const metadata = {
  title: 'Aperture - Professional Image Processing Platform',
  description: 'Transform your images with advanced filters, custom pipelines, and enterprise-scale processing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-logo">
              <span className="logo-icon">📷</span>
              <span className="logo-text">Aperture</span>
            </div>
            <ul className="nav-menu">
              <li><a href="/">Home</a></li>
              <li><a href="/bulk-processing">Bulk Processing</a></li>
              <li><a href="/pipeline-builder">Pipeline Builder</a></li>
              <li><a href="/marketplace">Marketplace</a></li>
            </ul>
          </div>
        </nav>
        <main className="main-content">
          {children}
        </main>
        <footer className="footer">
          <div className="footer-content">
            <p>&copy; 2026 Aperture. Professional Image Processing Platform.</p>
            <div className="footer-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Support</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
