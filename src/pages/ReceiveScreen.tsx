import React from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const ReceiveScreen = () => {
  const navigate = useNavigate()

  const qrData = "imperium.app/pay?amount=500&recipient=JimenaMedina"

  return (
    <div style={pageStyle}>
      <AppHeader title="Recibir" showBackButton />
      <div style={contentStyle}>
        <h1 style={titleStyle}>¡ Generado con éxito !</h1>
        <p style={subtitleStyle}>Código QR</p>
        <p style={expiryTextStyle}>Expira en 5 minutos</p>

        <div style={qrCodeContainer}>
          <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}`} alt="Código QR" style={qrImageStyle} />
          <div style={logoInQrStyle}>LOGO</div>
        </div>

        <button style={shareLinkButtonStyle}>
          <span style={shareIconStyle}>&#x27A4;</span> Compartir Link <span style={recipientNameStyle}>JIMENA MEDINA</span>
        </button>
        <button style={downloadButtonStyle}>
          Descargar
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
  marginBottom: '5px',
  textAlign: 'center',
}

const expiryTextStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#999',
  marginBottom: '30px',
}

const qrCodeContainer: React.CSSProperties = {
  position: 'relative',
  width: '250px',
  height: '250px',
  marginBottom: '40px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}

const qrImageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  borderRadius: '10px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
}

const logoInQrStyle: React.CSSProperties = {
  position: 'absolute',
  width: '60px',
  height: '60px',
  borderRadius: '5px',
  backgroundColor: 'white',
  padding: '5px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '10px',
}

const shareLinkButtonStyle: React.CSSProperties = {
  backgroundColor: '#4CAF50',
  color: 'white',
  padding: '15px 20px',
  borderRadius: '30px',
  border: 'none',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
  transition: 'background-color 0.3s ease',
  width: 'calc(100% - 40px)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '15px',
}

const shareIconStyle: React.CSSProperties = {
  marginRight: '10px',
  fontSize: '20px',
}

const recipientNameStyle: React.CSSProperties = {
  backgroundColor: '#FF6347',
  borderRadius: '20px',
  padding: '5px 10px',
  marginLeft: '10px',
  fontSize: '14px',
  fontWeight: 'normal',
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
}

export default ReceiveScreen