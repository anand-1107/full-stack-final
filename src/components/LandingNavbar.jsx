import '../styles/LandingNavbar.css'

function LandingNavbar({ onLogin, onRegister }) {
  return (
    <nav className="landing-navbar">
      <div className="navbar-container">
        <div className="logo">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">CertTracker</span>
        </div>
        <div className="nav-buttons">
          <button className="btn-login" onClick={onLogin}>Login</button>
          <button className="btn-register" onClick={onRegister}>Register</button>
        </div>
      </div>
    </nav>
  )
}

export default LandingNavbar
