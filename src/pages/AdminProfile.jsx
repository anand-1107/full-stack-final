import { useState } from 'react'
import '../styles/Profile.css'

function AdminProfile() {
  const [isEditing, setIsEditing] = useState(false)
  const [profilePic, setProfilePic] = useState(null)
  const [formData, setFormData] = useState({
    name: 'C.Vigneshwar Reddy',
    email: 'admin@gmail.com',
    phone: '+91 98765 43211',
    location: 'Hyderabad, India',
    role: 'System Administrator'
  })
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setProfilePic(URL.createObjectURL(file))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsEditing(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="profile">
      <h2>Admin Profile</h2>

      {success && (
        <div className="success-message">
          ✓ Profile updated successfully!
        </div>
      )}

      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-pic-section">
            <div className="profile-pic">
              {profilePic ? (
                <img src={profilePic} alt="Profile" />
              ) : (
                <span className="profile-placeholder">👤</span>
              )}
            </div>
            <label className="upload-btn">
              Upload Photo
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange}
                hidden
              />
            </label>
          </div>

          <div className="profile-info">
            <h3>{formData.name}</h3>
            <p>{formData.email}</p>
          </div>
        </div>

        <div className="profile-details">
          <div className="details-header">
            <h4>Personal Information</h4>
            {!isEditing ? (
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            ) : (
              <button className="cancel-btn" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="detail-row">
              <label>Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              ) : (
                <span>{formData.name}</span>
              )}
            </div>

            <div className="detail-row">
              <label>Email</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              ) : (
                <span>{formData.email}</span>
              )}
            </div>

            <div className="detail-row">
              <label>Phone</label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              ) : (
                <span>{formData.phone}</span>
              )}
            </div>

            <div className="detail-row">
              <label>Location</label>
              {isEditing ? (
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                />
              ) : (
                <span>{formData.location}</span>
              )}
            </div>

            <div className="detail-row">
              <label>Role</label>
              <span>{formData.role}</span>
            </div>

            {isEditing && (
              <button type="submit" className="save-btn">
                Save Changes
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminProfile
