import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './Dashboard.jsx'
import UsersTable from './UsersTable.jsx'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import './layout.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <div className="app-main">
          <Topbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<UsersTable />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
