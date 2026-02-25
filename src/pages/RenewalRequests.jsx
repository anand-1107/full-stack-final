import { useState } from 'react'
import '../styles/AdminTable.css'

function RenewalRequests() {
  const [requests, setRequests] = useState([
    { id: 1, userName: 'C.Harish Reddy', certification: 'AWS Solutions Architect', requestDate: '2024-12-01', status: 'Pending' },
    { id: 2, userName: 'C.Vigneshwar Reddy', certification: 'Google Cloud Professional', requestDate: '2024-12-05', status: 'Pending' },
    { id: 3, userName: 'S.Hemeswar Reddy', certification: 'Azure Administrator', requestDate: '2024-11-28', status: 'Pending' }
  ])

  const handleApprove = (id, name) => {
    if (window.confirm(`Approve renewal request for "${name}"?`)) {
      setRequests(requests.map(req => 
        req.id === id ? { ...req, status: 'Approved' } : req
      ))
    }
  }

  const handleReject = (id, name) => {
    if (window.confirm(`Reject renewal request for "${name}"?`)) {
      setRequests(requests.map(req => 
        req.id === id ? { ...req, status: 'Rejected' } : req
      ))
    }
  }

  return (
    <div className="admin-page">
      <h2>Renewal Requests</h2>
      <p className="page-subtitle">Manage certification renewal requests</p>
      
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Certification</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(req => (
              <tr key={req.id}>
                <td>{req.userName}</td>
                <td>{req.certification}</td>
                <td>{req.requestDate}</td>
                <td>
                  <span className={`badge ${
                    req.status === 'Approved' ? 'badge-success' : 
                    req.status === 'Rejected' ? 'badge-danger' : 
                    'badge-warning'
                  }`}>
                    {req.status}
                  </span>
                </td>
                <td>
                  {req.status === 'Pending' && (
                    <div className="action-buttons">
                      <button className="btn-approve" onClick={() => handleApprove(req.id, req.certification)}>
                        ✓ Approve
                      </button>
                      <button className="btn-reject" onClick={() => handleReject(req.id, req.certification)}>
                        ✗ Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RenewalRequests
