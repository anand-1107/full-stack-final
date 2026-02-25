import ProfileDropdown from './ProfileDropdown'
import '../styles/Navbar.css'

function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="hamburger-btn" onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="brand">
          <span className="brand-icon">🎓</span>
          <h1>Certification Tracker</h1>
        </div>
      </div>
      <ProfileDropdown />
    </nav>
  )
}

export default Navbar
