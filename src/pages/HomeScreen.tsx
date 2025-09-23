import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const HomeScreen = () => {
  const navigate = useNavigate()

  const wallets = [
    { id: 1, name: 'Wallet 1' },
    { id: 2, name: 'Wallet 2' },
  ]

  const lastMovements = [
    { id: 1, amount: 590, currency: 'MXN', type: 'in' },
    { id: 2, amount: 10, currency: 'MXN', type: 'in' },
    { id: 3, amount: 1500, currency: 'MXN', type: 'out' },
  ]

  const getMovementColor = (type: string) => (type === 'in' ? '#4CAF50' : '#E57373')

  return (
    <div style={pageStyle}>
      <AppHeader smallLogo="LOGO" showSettings showProfile />
      <div style={contentStyle}>
        <div style={addWalletButtonStyle}>
          Agregar Wallet <span style={plusIconStyle}>+</span>
        </div>

        <div style={walletListStyle}>
          {wallets.map(wallet => (
            <div key={wallet.id} style={walletItemStyle}>
              <span style={walletNameStyle}>{wallet.name}</span>
              <div style={walletActionsStyle}>
                <span style={walletActionIconStyle}>✏️ Editar</span>
                <span style={walletActionIconStyle}>🗑️ Borrar</span>
              </div>
            </div>
          ))}
        </div>

        <div style={qrActionsContainer}>
          <div style={qrActionButtonStyle} onClick={() => navigate('/pay')}>
            <span style={qrIconStyle}>&#x1F4F6;</span>
            <p style={qrActionTextStyle}>Pagar</p>
          </div>
          <div style={qrActionButtonStyle} onClick={() => navigate('/receive')}>
            <span style={qrIconStyle}>&#x1F4F6;</span>
            <p style={qrActionTextStyle}>Recibir</p>
          </div>
        </div>

        <h3 style={sectionTitleStyle}>Noticias para ti</h3>
        <div style={adCardStyle}>
          <div style={adImageStyle}>IMG</div>
          <div style={adContentStyle}>
            <p style={adTextStyle}>Adquiere tu iPhone 17 a 6 meses sin intereses con IMPERIUM</p>
            <button style={adButtonStyle}>Leer más</button>
          </div>
          <div style={adCircle(1, '#A3E3CC')}></div>
          <div style={adCircle(2, '#6C8EA1')}></div>
        </div>

        <h3 style={sectionTitleStyle}>Últimos movimientos</h3>
        <div style={recentMovementsCard}>
          {lastMovements.map(movement => (
            <div key={movement.id} style={movementItemStyle}>
              <span style={{ ...movementDotStyle, backgroundColor: getMovementColor(movement.type) }}></span>
              <span style={{ color: getMovementColor(movement.type) }}>{movement.currency}$ {movement.amount}</span>
            </div>
          ))}
          <div style={bottomCircle(1, '#FFD700')}></div>
          <div style={bottomCircle(2, '#FFB300')}></div>
        </div>
      </div>
      <div style={gradientBottomStyle}></div>
    </div>
  )
}

const pageStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  backgroundColor: '#F8F8F8',
  position: 'relative',
  overflowY: 'auto',
}

const contentStyle: React.CSSProperties = {
  padding: '20px',
  flexGrow: 1,
}

const addWalletButtonStyle: React.CSSProperties = {
  backgroundColor: '#E0E0E0',
  borderRadius: '25px',
  padding: '15px 20px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '18px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '20px',
  cursor: 'pointer',
  boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
}

const plusIconStyle: React.CSSProperties = {
  marginLeft: '10px',
  fontSize: '24px',
}

const walletListStyle: React.CSSProperties = {
  marginBottom: '20px',
}

const walletItemStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 0',
  borderBottom: '1px solid #E0E0E0',
  color: '#6A6A6A',
  fontSize: '16px',
}

const walletNameStyle: React.CSSProperties = {
  fontWeight: 'bold',
  color: '#4A4A4A',
}

const walletActionsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '15px',
}

const walletActionIconStyle: React.CSSProperties = {
  cursor: 'pointer',
  fontSize: '14px',
}

const qrActionsContainer: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-around',
  gap: '15px',
  marginBottom: '30px',
}

const qrActionButtonStyle: React.CSSProperties = {
  flex: 1,
  backgroundColor: 'white',
  borderRadius: '15px',
  padding: '20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
  cursor: 'pointer',
  transition: 'transform 0.2s ease-in-out',
}

const qrIconStyle: React.CSSProperties = {
  fontSize: '40px',
  color: '#4CAF50',
  marginBottom: '10px',
}

const qrActionTextStyle: React.CSSProperties = {
  fontSize: '16px',
  fontWeight: 'bold',
  color: '#4A4A4A',
}

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '20px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '15px',
}

const adCardStyle: React.CSSProperties = {
  backgroundColor: '#E5F6F1',
  borderRadius: '15px',
  padding: '15px',
  display: 'flex',
  alignItems: 'center',
  marginBottom: '30px',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
}

const adImageStyle: React.CSSProperties = {
  width: '100px',
  height: 'auto',
  marginRight: '15px',
  backgroundColor: '#ccc',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '12px',
}

const adContentStyle: React.CSSProperties = {
  flexGrow: 1,
}

const adTextStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#4A4A4A',
  marginBottom: '10px',
}

const adButtonStyle: React.CSSProperties = {
  backgroundColor: '#FFB300',
  color: 'white',
  padding: '8px 15px',
  borderRadius: '20px',
  border: 'none',
  fontSize: '12px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const adCircle = (num: number, color: string): React.CSSProperties => ({
  position: 'absolute',
  width: '70px',
  height: '70px',
  borderRadius: '50%',
  backgroundColor: color,
  opacity: 0.5,
  [num === 1 ? 'top' : 'bottom']: '-20px',
  [num === 1 ? 'right' : 'left']: '-20px',
})

const recentMovementsCard: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '15px',
  padding: '20px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
  position: 'relative',
  overflow: 'hidden',
  minHeight: '150px',
}

const movementItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '10px',
  fontSize: '16px',
  fontWeight: 'bold',
}

const movementDotStyle: React.CSSProperties = {
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  marginRight: '10px',
}

const bottomCircle = (num: number, color: string): React.CSSProperties => ({
  position: 'absolute',
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: color,
  opacity: 0.6,
  [num === 1 ? 'bottom' : 'top']: '-30px',
  [num === 1 ? 'right' : 'left']: '-30px',
})

const gradientBottomStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: '100%',
  height: '30%',
  background: 'linear-gradient(to top, #A3E3CC, transparent)',
  opacity: 0.6,
  zIndex: 0,
}

export default HomeScreen