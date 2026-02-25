import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminNavbar from './AdminNavbar'
import AdminSidebar from './AdminSidebar'
import '../styles/AdminLayout.css'

function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <div className="admin-layout">
      <AdminNavbar toggleSidebar={toggleSidebar} />
      <div className="admin-layout-content">
        <AdminSidebar isOpen={isSidebarOpen} />
        <main className={`admin-main ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <Outlet />
        </main>
      </div>
      {isSidebarOpen && <div className="admin-sidebar-overlay" onClick={toggleSidebar}></div>}
    </div>
  )
}

export default AdminLayout
