import { getCertificationStatus } from '../utils/certificationUtils'
import '../styles/AdminTable.css'

function ExpiryTracking() {
  const certifications = [
    { id: 1, userName: 'C.Harish Reddy', name: 'AWS Solutions Architect', expiryDate: '2024-12-25' },
    { id: 2, userName: 'C.Vigneshwar Reddy', name: 'Google Cloud Professional', expiryDate: '2024-12-20' },
    { id: 3, userName: 'S.Hemeswar Reddy', name: 'Azure Administrator', expiryDate: '2023-03-10' },
    { id: 4, userName: 'K.Sai Kumar', name: 'Kubernetes Administrator', expiryDate: '2024-12-15' }
  ]

  const getStatusBadge = (status) => {
    const classes = {
      'Valid': 'badge-success',
      'Expiring Soon': 'badge-warning',
      'Expired': 'badge-danger'
    }
    return <span className={`badge ${classes[status]}`}>{status}</span>
  }

  const getDaysRemaining = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const days = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))
    return days
  }

  return (
    <div className="admin-page">
      <h2>Expiry Tracking</h2>
      <p className="page-subtitle">Monitor certifications expiring soon</p>
      
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Certification</th>
              <th>Expiry Date</th>
              <th>Days Remaining</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map(cert => {
              const status = getCertificationStatus(cert.expiryDate)
              const daysRemaining = getDaysRemaining(cert.expiryDate)
              return (
                <tr key={cert.id} className={status === 'Expired' ? 'row-danger' : status === 'Expiring Soon' ? 'row-warning' : ''}>
                  <td>{cert.userName}</td>
                  <td>{cert.name}</td>
                  <td>{cert.expiryDate}</td>
                  <td>{daysRemaining > 0 ? `${daysRemaining} days` : 'Expired'}</td>
                  <td>{getStatusBadge(status)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ExpiryTracking
