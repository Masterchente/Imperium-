import React from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const PaymentSuccessScreen = () => {
  const navigate = useNavigate()

  return (
    <div style={pageStyle}>
      <AppHeader title="" />
      <div style={contentStyle}>
        <h1 style={titleStyle}>¡ Pago exitoso !</h1>
        <p style={subtitleStyle}>Datos del pago:</p>

        <div style={successIconContainer}>
          <span style={successIconStyle}>&#x1F4F6;</span>
        </div>

        <div style={detailsContainerStyle}>
          <p style={labelStyle}>Receptor</p>
          <p style={valueStyle}>Jimena Menendes Medina</p>
          <p style={labelStyle}>Folio</p>
          <p style={valueStyle}>ENT 333</p>
          <p style={labelStyle}>Monto</p>
          <p style={{ ...valueStyle, color: '#4CAF50' }}>$1000.00</p>
          <p style={labelStyle}>Wallet</p>
          <p style={valueStyle}>Wallet 1</p>
          <p style={labelStyle}>Fecha</p>
          <p style={valueStyle}>23/09/2025</p>
        </div>

        <button style={downloadButtonStyle}>
          Descargar
        </button>
        <button style={finishButtonStyle} onClick={() => navigate('/home')}>
          Concluir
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
  justifyContent: 'flex-start',
}

const titleStyle: React.CSSProperties = {
  fontSize: '32px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginTop: '30px',
  marginBottom: '10px',
  textAlign: 'center',
}

const subtitleStyle: React.CSSProperties = {
  fontSize: '18px',
  color: '#6A6A6A',
  marginBottom: '30px',
  textAlign: 'center',
}

const successIconContainer: React.CSSProperties = {
  backgroundColor: '#4CAF50',
  borderRadius: '50%',
  width: '80px',
  height: '80px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '30px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
}

const successIconStyle: React.CSSProperties = {
  fontSize: '40px',
  color: 'white',
}

const detailsContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '15px',
  padding: '30px 20px',
  width: 'calc(100% - 40px)',
  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
  marginBottom: '40px',
  textAlign: 'center',
}

const labelStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#999',
  marginBottom: '5px',
  marginTop: '15px',
}

const valueStyle: React.CSSProperties = {
  fontSize: '18px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '10px',
}

const downloadButtonStyle: React.CSSProperties = {
  backgroundColor: '#A3E3CC',
  color: '#333',
  padding: '15px 40px',
  borderRadius: '30px',
  border: 'none',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  transition: 'background-color 0.3s ease',
  width: 'calc(100% - 40px)',
  marginBottom: '15px',
}

const finishButtonStyle: React.CSSProperties = {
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

export default PaymentSuccessScreen