import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/ProfileDropdown.css'

function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleViewProfile = () => {
    setIsOpen(false)
    navigate('/profile')
  }

  const handleLogout = () => {
    setIsOpen(false)
    navigate('/')
  }

  return (
    <div className="profile-dropdown" ref={dropdownRef}>
      <button className="profile-btn" onClick={() => setIsOpen(!isOpen)}>
        <div className="user-avatar">👤</div>
        <span className="dropdown-arrow">▼</span>
      </button>

      {isOpen && (
        <div className="dropdown-menu">
          <button className="dropdown-item" onClick={handleViewProfile}>
            <span className="item-icon">👤</span>
            View Profile
          </button>
          <button className="dropdown-item" onClick={handleLogout}>
            <span className="item-icon">🚪</span>
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfileDropdown
