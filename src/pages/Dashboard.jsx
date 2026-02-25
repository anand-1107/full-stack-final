import DashboardCard from '../components/DashboardCard'
import '../styles/Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="welcome">
        <h2>Welcome back!</h2>
        <p>Here's an overview of your certifications</p>
      </div>
      <div className="stats">
        <DashboardCard 
          icon="📜" 
          title="Total Certifications" 
          value="12"
        />
        <DashboardCard 
          icon="⏰" 
          title="Expiring Soon" 
          value="3"
          variant="expiring"
        />
        <DashboardCard 
          icon="❌" 
          title="Expired" 
          value="1"
          variant="expired"
        />
      </div>
    </div>
  )
}

export default Dashboard
