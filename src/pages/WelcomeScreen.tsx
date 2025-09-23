import React from 'react'
import { useNavigate } from 'react-router-dom'

const WelcomeScreen = () => {
  const navigate = useNavigate()

  return (
    <div style={fullPageStyle}>
      <div style={contentWrapperStyle}>
        <div style={logoStyle}>LOGO</div> {/* Placeholder for logo */}
        <h1 style={titleStyle}>BIENVENIDO A IMPERIUM</h1>
        <p style={subtitleStyle}>Scan → Paga → Listo</p>
        <p style={descriptionStyle}>La seguridad del banco con la rapidez del cash</p>
        <button
          style={buttonStyle}
          onClick={() => navigate('/login')}
        >
          Comenzar
        </button>
      </div>
      <div style={topCirclesStyle}>
        <div style={circleStyle(150, '#A3E3CC', 'top', '-50px', 'left', '-20px')}></div>
        <div style={circleStyle(120, '#627c85', 'top', '-20px', 'right', '10px')}></div>
        <div style={circleStyle(100, '#f4faff', 'top', '80px', 'left', '100px')}></div>
      </div>
      <div style={gradientBottomStyle}></div>
    </div>
  )
}

const fullPageStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  backgroundColor: '#F8F8F8',
  position: 'relative',
  overflow: 'hidden',
}

const contentWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  flexGrow: 1,
  zIndex: 1,
  padding: '20px',
  textAlign: 'center',
}

const logoStyle: React.CSSProperties = {
  width: '150px',
  height: '150px',
  marginBottom: '20px',
  backgroundColor: '#ccc',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '24px',
}

const titleStyle: React.CSSProperties = {
  fontSize: '26px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '10px',
}

const subtitleStyle: React.CSSProperties = {
  fontSize: '18px',
  color: '#6A6A6A',
  marginBottom: '5px',
}

const descriptionStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#8A8A8A',
  marginBottom: '30px',
}

const buttonStyle: React.CSSProperties = {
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
}

const topCirclesStyle: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '40%',
  overflow: 'hidden',
}

const circleStyle = (size: number, color: string, topPos: string, topVal: string, leftOrRight: string, lrVal: string): React.CSSProperties => ({
  position: 'absolute',
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  backgroundColor: color,
  [topPos]: topVal,
  [leftOrRight]: lrVal,
  opacity: 0.7,
})

const gradientBottomStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: '100%',
  height: '30%',
  background: 'linear-gradient(to top, #A3E3CC, transparent)',
  opacity: 0.6,
}

export default WelcomeScreen