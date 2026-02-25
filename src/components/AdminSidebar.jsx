import { Link, useLocation } from 'react-router-dom'
import '../styles/AdminSidebar.css'

function AdminSidebar({ isOpen }) {
  const location = useLocation()

  const menuItems = [
    { path: '/admin-dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin-certifications', icon: '📋', label: 'Manage Certifications' },
    { path: '/admin-users', icon: '👥', label: 'Users' },
    { path: '/admin-expiry', icon: '⏰', label: 'Expiry Tracking' },
    { path: '/admin-renewals', icon: '🔄', label: 'Renewal Requests' }
  ]

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : 'closed'}`}>
      <ul>
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              title={!isOpen ? item.label : ''}
            >
              <span className="admin-menu-icon">{item.icon}</span>
              <span className="admin-menu-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default AdminSidebar
