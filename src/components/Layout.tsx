import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
      <nav style={{
        backgroundColor: 'var(--dark-slate-gray)',
        color: 'var(--alice-blue)',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-around',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <Link to="/dashboard" style={{ color: 'var(--alice-blue)', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/transactions" style={{ color: 'var(--alice-blue)', textDecoration: 'none' }}>Transactions</Link>
        <Link to="/qr-generator" style={{ color: 'var(--alice-blue)', textDecoration: 'none' }}>Generate QR</Link>
      </nav>
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout