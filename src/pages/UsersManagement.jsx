import { useState } from 'react'
import '../styles/AdminTable.css'

function UsersManagement() {
  const [search, setSearch] = useState('')
  const [users] = useState([
    { id: 1, name: 'C.Harish Reddy', email: 'harish.reddy@example.com', certifications: 5, status: 'Active' },
    { id: 2, name: 'C.Vigneshwar Reddy', email: 'vigneshwar.reddy@example.com', certifications: 3, status: 'Active' },
    { id: 3, name: 'S.Hemeswar Reddy', email: 'hemeswar.reddy@example.com', certifications: 7, status: 'Active' },
    { id: 4, name: 'K.Sai Kumar', email: 'sai.kumar@example.com', certifications: 2, status: 'Active' }
  ])

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="admin-page">
      <h2>Users Management</h2>
      <p className="page-subtitle">Manage all registered users</p>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Search users by name or email..."
          className="admin-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Certifications</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.certifications}</td>
                <td>
                  <span className={`badge ${user.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UsersManagement
