import '../styles/DashboardCard.css'

function DashboardCard({ icon, title, value, variant }) {
  return (
    <div className={`dashboard-card ${variant || ''}`}>
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p className="card-value">{value}</p>
    </div>
  )
}

export default DashboardCard
