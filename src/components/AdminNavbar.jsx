import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import '../styles/AdminNavbar.css'

function AdminNavbar({ toggleSidebar }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const navigate = useNavigate()
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    navigate('/')
  }

  const handleViewProfile = () => {
    navigate('/admin-profile')
    setIsDropdownOpen(false)
  }

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <button className="admin-hamburger-btn" onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="admin-brand">
          <span className="admin-brand-icon">🎓</span>
          <h1>Admin Panel</h1>
        </div>
      </div>
      <div className="admin-profile-dropdown" ref={dropdownRef}>
        <button className="admin-profile-btn" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
          <div className="admin-avatar">A</div>
          <span className="admin-dropdown-arrow">▼</span>
        </button>
        {isDropdownOpen && (
          <div className="admin-dropdown-menu">
            <button className="admin-dropdown-item" onClick={handleViewProfile}>
              <span className="admin-item-icon">👤</span>
              View Profile
            </button>
            <button className="admin-dropdown-item" onClick={handleLogout}>
              <span className="admin-item-icon">🚪</span>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default AdminNavbar
