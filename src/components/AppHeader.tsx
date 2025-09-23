import React from 'react'
import { useNavigate } from 'react-router-dom'

const AppHeader = ({ title, showBackButton, showSettings, showProfile, smallLogo }: {
  title?: string
  showBackButton?: boolean
  showSettings?: boolean
  showProfile?: boolean
  smallLogo?: string
}) => {
  const navigate = useNavigate()

  return (
    <div style={headerStyle}>
      <div style={statusBarLeft}>
        {showBackButton && <span onClick={() => navigate(-1)} style={backButtonStyle}>&#8592;</span>}
        {smallLogo && <img src={smallLogo} alt="Imperium Logo" style={smallLogoStyle} />}
        {title && <span style={headerTitleStyle}>{title}</span>}
      </div>
      <div style={statusBarRight}>
        {/* Placeholder for status icons */}
        <span style={statusIconStyle}>📶</span>
        <span style={statusIconStyle}>📶</span>
        <span style={statusIconStyle}>🔋</span>
      </div>
    </div>
  )
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 15px',
  backgroundColor: '#f8f8f8',
  borderBottom: 'none',
  color: '#333',
}

const statusBarLeft: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
}

const statusBarRight: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
}

const statusIconStyle: React.CSSProperties = {
  width: '18px',
  height: '18px',
}

const backButtonStyle: React.CSSProperties = {
  fontSize: '24px',
  cursor: 'pointer',
  color: '#333',
  marginRight: '10px',
}

const smallLogoStyle: React.CSSProperties = {
  width: '24px',
  height: '24px',
  marginRight: '5px',
}

const headerTitleStyle: React.CSSProperties = {
  fontSize: '20px',
  fontWeight: 'bold',
  color: '#333',
}

export default AppHeader