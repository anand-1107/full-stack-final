import { useState } from 'react'
import { getCertificationStatus } from '../utils/certificationUtils'
import '../styles/AdminTable.css'

function ManageCertifications() {
  const [certifications, setCertifications] = useState([
    { id: 1, userName: 'C.Harish Reddy', name: 'AWS Solutions Architect', organization: 'Amazon', issueDate: '2023-01-15', expiryDate: '2026-01-15' },
    { id: 2, userName: 'C.Vigneshwar Reddy', name: 'Google Cloud Professional', organization: 'Google', issueDate: '2022-06-20', expiryDate: '2024-12-25' },
    { id: 3, userName: 'S.Hemeswar Reddy', name: 'Azure Administrator', organization: 'Microsoft', issueDate: '2021-03-10', expiryDate: '2023-03-10' },
    { id: 4, userName: 'K.Sai Kumar', name: 'Kubernetes Administrator', organization: 'CNCF', issueDate: '2023-08-05', expiryDate: '2026-08-05' }
  ])

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setCertifications(certifications.filter(cert => cert.id !== id))
    }
  }

  const getStatusBadge = (status) => {
    const classes = {
      'Valid': 'badge-success',
      'Expiring Soon': 'badge-warning',
      'Expired': 'badge-danger'
    }
    return <span className={`badge ${classes[status]}`}>{status}</span>
  }

  return (
    <div className="admin-page">
      <h2>Manage Certifications</h2>
      <p className="page-subtitle">View and manage all user certifications</p>
      
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Certification</th>
              <th>Organization</th>
              <th>Issue Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map(cert => {
              const status = getCertificationStatus(cert.expiryDate)
              return (
                <tr key={cert.id}>
                  <td>{cert.userName}</td>
                  <td>{cert.name}</td>
                  <td>{cert.organization}</td>
                  <td>{cert.issueDate}</td>
                  <td>{cert.expiryDate}</td>
                  <td>{getStatusBadge(status)}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-edit">✏️ Edit</button>
                      <button className="btn-delete" onClick={() => handleDelete(cert.id, cert.name)}>🗑️ Delete</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageCertifications
