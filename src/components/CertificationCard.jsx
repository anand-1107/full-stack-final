import '../styles/CertificationCard.css'

function CertificationCard({ certification, status, onClick }) {
  const getStatusClass = (status) => {
    if (status === 'Valid') return 'status-valid'
    if (status === 'Expiring Soon') return 'status-expiring'
    if (status === 'Expired') return 'status-expired'
  }

  return (
    <div className="cert-card" onClick={onClick}>
      <div className="cert-header">
        <h3>{certification.name}</h3>
        <span className={`status ${getStatusClass(status)}`}>
          {status}
        </span>
      </div>
      <p className="organization">{certification.organization}</p>
      <div className="cert-dates">
        <div>
          <span className="label">Issue Date:</span>
          <span>{certification.issueDate}</span>
        </div>
        <div>
          <span className="label">Expiry Date:</span>
          <span>{certification.expiryDate}</span>
        </div>
      </div>
    </div>
  )
}

export default CertificationCard
