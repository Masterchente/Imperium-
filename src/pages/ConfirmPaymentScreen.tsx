import React from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const ConfirmPaymentScreen = () => {
  const navigate = useNavigate()

  const handleAcceptPayment = () => {
    navigate('/payment-success')
  }

  return (
    <div style={pageStyle}>
      <AppHeader title="" showBackButton />
      <div style={contentStyle}>
        <h1 style={titleStyle}>¡ IMPORTANTE !</h1>
        <p style={subtitleStyle}>Verifica si la cantidad y los datos son correctos</p>

        <div style={detailsContainerStyle}>
          <p style={labelStyle}>Monto</p>
          <p style={amountStyle}>$ 1000.00</p>
          <p style={labelStyle}>Receptor</p>
          <p style={receiverStyle}>Jimena Menendes Medina</p>
          <p style={labelStyle}>Wallet</p>
          <p style={walletStyle}>Wallet 1</p>
          <p style={labelStyle}>Descripción</p>
          <div style={descriptionInputContainer}>
            <input type="text" value="Vicente" readOnly style={descriptionInputStyle} />
            <span style={dateStyle}>Fecha: 23/09/2025</span>
          </div>
        </div>

        <button style={acceptButtonStyle} onClick={handleAcceptPayment}>
          Aceptar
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

const detailsContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '15px',
  padding: '30px 20px',
  width: 'calc(100% - 40px)',
  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
  marginBottom: '40px',
  textAlign: 'left',
}

const labelStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#999',
  marginBottom: '5px',
  marginTop: '15px',
}

const amountStyle: React.CSSProperties = {
  fontSize: '36px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '20px',
}

const receiverStyle: React.CSSProperties = {
  fontSize: '20px',
  fontWeight: 'bold',
  color: '#4CAF50',
  marginBottom: '20px',
}

const walletStyle: React.CSSProperties = {
  fontSize: '18px',
  color: '#4A4A4A',
  marginBottom: '20px',
}

const descriptionInputContainer: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  marginTop: '10px',
}

const descriptionInputStyle: React.CSSProperties = {
  backgroundColor: '#E0E0E0',
  border: 'none',
  borderRadius: '10px',
  padding: '10px 15px',
  fontSize: '16px',
  color: '#333',
  flexGrow: 1,
  marginRight: '15px',
}

const dateStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#6A6A6A',
}

const acceptButtonStyle: React.CSSProperties = {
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

export default ConfirmPaymentScreen