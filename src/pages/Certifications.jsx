import { useState } from 'react'
import { getCertificationStatus } from '../utils/certificationUtils'
import CertificationCard from '../components/CertificationCard'
import Modal from '../components/Modal'
import '../styles/Certifications.css'

function Certifications() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedCert, setSelectedCert] = useState(null)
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

  const certsWithStatus = certifications.map(cert => ({
    ...cert,
    status: getCertificationStatus(cert.expiryDate)
  }))

  const filteredCerts = certsWithStatus.filter(cert => {
    const matchesSearch = cert.name.toLowerCase().includes(search.toLowerCase()) ||
                         cert.organization.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'All' || cert.status === filter
    return matchesSearch && matchesFilter
  })

  const handleDelete = (id) => {
    setCertifications(certifications.filter(cert => cert.id !== id))
    setSelectedCert(null)
  }

  const getStatusClass = (status) => {
    if (status === 'Valid') return 'status-valid'
    if (status === 'Expiring Soon') return 'status-expiring'
    if (status === 'Expired') return 'status-expired'
  }

  return (
    <div className="certifications">
      <h2>My Certifications</h2>
      
      <div className="controls">
        <input
          type="text"
          placeholder="Search certifications..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          className="filter-dropdown"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Valid">Valid</option>
          <option value="Expired">Expired</option>
          <option value="Expiring Soon">Expiring Soon</option>
        </select>
      </div>

      <div className="cert-list">
        {filteredCerts.length > 0 ? (
          filteredCerts.map(cert => (
            <CertificationCard 
              key={cert.id} 
              certification={cert} 
              status={cert.status}
              onClick={() => setSelectedCert(cert)}
            />
          ))
        ) : (
          <p className="no-results">No certifications found</p>
        )}
      </div>

      <Modal 
        isOpen={!!selectedCert} 
        onClose={() => setSelectedCert(null)}
        title="Certification Details"
      >
        {selectedCert && (
          <div className="cert-modal-content">
            <div className="modal-status">
              <span className={`status ${getStatusClass(selectedCert.status)}`}>
                {selectedCert.status}
              </span>
            </div>
            
            <h3 className="modal-cert-name">{selectedCert.name}</h3>
            <p className="modal-organization">{selectedCert.organization}</p>
            
            <div className="modal-details">
              <div className="detail-row">
                <span className="detail-label">Issue Date:</span>
                <span className="detail-value">{selectedCert.issueDate}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Expiry Date:</span>
                <span className="detail-value">{selectedCert.expiryDate}</span>
              </div>
            </div>

            <div className="cert-preview">
              <h4>Certificate Preview</h4>
              <div className="preview-placeholder">
                <span className="preview-icon">📜</span>
                <p>Certificate Document</p>
              </div>
            </div>

            <button 
              className="delete-btn" 
              onClick={() => {
                if (window.confirm('Are you sure you want to delete this certification?')) {
                  handleDelete(selectedCert.id)
                }
              }}
            >
              🗑️ Delete Certification
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Certifications
