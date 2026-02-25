import { Link } from 'react-router-dom'
import '../styles/Navigation.css'

function Navigation() {
  return (
    <nav className="navigation">
      <h1>Certification Tracker</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/certifications">Certifications</Link></li>
        <li><Link to="/add">Add New</Link></li>
      </ul>
    </nav>
  )
}

export default Navigation
