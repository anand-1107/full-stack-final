import { Link, useLocation } from 'react-router-dom'
import '../styles/Sidebar.css'

function Sidebar({ isOpen }) {
  const location = useLocation()

  const menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/certifications', icon: '📋', label: 'My Certifications' },
    { path: '/add-certification', icon: '➕', label: 'Add Certification' },
    { path: '/delete-certifications', icon: '🗑️', label: 'Delete Certifications' }
  ]

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <ul>
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              title={!isOpen ? item.label : ''}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
