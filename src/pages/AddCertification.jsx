import { useState } from 'react'
import '../styles/AddCertification.css'

function AddCertification() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    issueDate: '',
    expiryDate: '',
    file: null
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, file: e.target.files[0] }))
    if (errors.file) {
      setErrors(prev => ({ ...prev, file: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Certification name is required'
    if (!formData.organization) newErrors.organization = 'Organization is required'
    if (!formData.issueDate) newErrors.issueDate = 'Issue date is required'
    if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required'
    if (formData.issueDate && formData.expiryDate && formData.issueDate >= formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date must be after issue date'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length === 0) {
      setSuccess(true)
      setFormData({
        name: '',
        organization: '',
        issueDate: '',
        expiryDate: '',
        file: null
      })
      setTimeout(() => setSuccess(false), 3000)
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className="add-certification">
      <h2>Add New Certification</h2>
      
      {success && (
        <div className="success-message">
          ✓ Certification added successfully!
        </div>
      )}

      <form className="cert-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Certification Name</label>
          <input
            type="text"
            name="name"
            placeholder="e.g., AWS Certified Solutions Architect"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Organization</label>
          <input
            type="text"
            name="organization"
            placeholder="e.g., Amazon Web Services"
            value={formData.organization}
            onChange={handleChange}
            className={errors.organization ? 'error' : ''}
          />
          {errors.organization && <span className="error-msg">{errors.organization}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Issue Date</label>
            <input
              type="date"
              name="issueDate"
              value={formData.issueDate}
              onChange={handleChange}
              className={errors.issueDate ? 'error' : ''}
            />
            {errors.issueDate && <span className="error-msg">{errors.issueDate}</span>}
          </div>

          <div className="form-group">
            <label>Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className={errors.expiryDate ? 'error' : ''}
            />
            {errors.expiryDate && <span className="error-msg">{errors.expiryDate}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Upload Certificate</label>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="file-input"
          />
          {formData.file && <span className="file-name">📄 {formData.file.name}</span>}
        </div>

        <button type="submit" className="submit-btn">Add Certification</button>
      </form>
    </div>
  )
}

export default AddCertification
