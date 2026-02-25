import '../styles/AdminDashboard.css'

function AdminDashboard() {
  const stats = [
    { title: 'Total Users', value: '248', icon: '👥', color: 'blue' },
    { title: 'Total Certifications', value: '1,234', icon: '📋', color: 'green' },
    { title: 'Expired Certifications', value: '45', icon: '❌', color: 'red' },
    { title: 'Pending Renewals', value: '23', icon: '🔄', color: 'orange' }
  ]

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <p className="admin-subtitle">Overview of certification management system</p>
      
      <div className="admin-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`admin-stat-card ${stat.color}`}>
            <div className="admin-stat-icon">{stat.icon}</div>
            <div className="admin-stat-content">
              <h3>{stat.title}</h3>
              <p className="admin-stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard
