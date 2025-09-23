import React from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const PayScreen = () => {
  const navigate = useNavigate()

  const handleScanQr = () => {
    navigate('/confirm-payment')
  }

  return (
    <div style={pageStyle}>
      <AppHeader title="Pagar" showBackButton />
      <div style={contentStyle}>
        <h2 style={titleStyle}>Escanear código QR</h2>
        <p style={subtitleStyle}>Introduzca el Código para pagar</p>

        <div style={qrScannerPlaceholder}>
          <span style={qrIconStyle}>&#x1F4F6;</span>
        </div>

        <button style={scanButtonStyle} onClick={handleScanQr}>
          Leer código QR
        </button>
      </div>
    </div>
  )
}

const pageStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  backgroundColor: '#F8F8F8',
}

const contentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  flexGrow: 1,
  justifyContent: 'center',
}

const titleStyle: React.CSSProperties = {
  fontSize: '24px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '10px',
}

const subtitleStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#6A6A6A',
  marginBottom: '40px',
}

const qrScannerPlaceholder: React.CSSProperties = {
  width: '200px',
  height: '200px',
  border: '2px solid #4CAF50',
  borderRadius: '15px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '50px',
  backgroundColor: 'white',
  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
}

const qrIconStyle: React.CSSProperties = {
  fontSize: '80px',
  color: '#4CAF50',
}

const scanButtonStyle: React.CSSProperties = {
  backgroundColor: '#4CAF50',
  color: 'white',
  padding: '15px 40px',
  borderRadius: '30px',
  border: 'none',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
  transition: 'background-color 0.3s ease',
  width: 'calc(100% - 40px)',
}

export default PayScreen