import { useState } from 'react'
import { getCertificationStatus } from '../utils/certificationUtils'
import '../styles/DeleteCertifications.css'

function DeleteCertifications() {
  const [certifications, setCertifications] = useState([
    {
      id: 1,
      name: 'AWS Certified Solutions Architect',
      organization: 'Amazon Web Services',
      issueDate: '2023-01-15',
      expiryDate: '2026-01-15'
    },
    {
      id: 2,
      name: 'Google Cloud Professional',
      organization: 'Google Cloud',
      issueDate: '2022-06-20',
      expiryDate: '2024-12-25'
    },
    {
      id: 3,
      name: 'Microsoft Azure Administrator',
      organization: 'Microsoft',
      issueDate: '2021-03-10',
      expiryDate: '2023-03-10'
    },
    {
      id: 4,
      name: 'Certified Kubernetes Administrator',
      organization: 'CNCF',
      issueDate: '2023-08-05',
      expiryDate: '2026-08-05'
    }
  ])

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setCertifications(certifications.filter(cert => cert.id !== id))
    }
  }

  const getStatusClass = (status) => {
    if (status === 'Valid') return 'status-valid'
    if (status === 'Expiring Soon') return 'status-expiring'
    if (status === 'Expired') return 'status-expired'
  }

  return (
    <div className="delete-certifications">
      <h2>Delete Certifications</h2>
      <p className="page-description">Select certifications to remove from your account</p>

      {certifications.length > 0 ? (
        <div className="delete-list">
          {certifications.map(cert => {
            const status = getCertificationStatus(cert.expiryDate)
            return (
              <div key={cert.id} className="delete-card">
                <div className="delete-card-content">
                  <div className="delete-card-header">
                    <h3>{cert.name}</h3>
                    <span className={`status ${getStatusClass(status)}`}>
                      {status}
                    </span>
                  </div>
                  <p className="organization">{cert.organization}</p>
                  <div className="dates">
                    <span>Issue: {cert.issueDate}</span>
                    <span>Expiry: {cert.expiryDate}</span>
                  </div>
                </div>
                <button 
                  className="delete-action-btn"
                  onClick={() => handleDelete(cert.id, cert.name)}
                >
                  🗑️ Delete
                </button>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>No certifications to delete</p>
        </div>
      )}
    </div>
  )
}

export default DeleteCertifications
