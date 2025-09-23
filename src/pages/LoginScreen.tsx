import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const LoginScreen = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    // TODO: Implement login logic
    navigate('/home')
  }

  return (
    <div style={pageStyle}>
      <AppHeader />
      <div style={contentStyle}>
        <div style={logoStyle}>LOGO</div>

        <input
          type="text"
          placeholder="Usuario o Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <div style={passwordInputContainer}>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ ...inputStyle, marginBottom: '0', flexGrow: 1 }}
          />
          <span style={togglePasswordVisibilityStyle}>👁️</span>
        </div>
        <p style={forgotPasswordStyle}>Olvidaste la contraseña?</p>

        <button style={primaryButtonStyle} onClick={handleLogin}>
          Entrar
        </button>
        <button style={secondaryButtonStyle} onClick={() => navigate('/register')}>
          Regístrate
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

const logoStyle: React.CSSProperties = {
  width: '120px',
  height: '120px',
  marginBottom: '40px',
  backgroundColor: '#ccc',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '18px',
}

const inputStyle: React.CSSProperties = {
  width: 'calc(100% - 40px)',
  padding: '15px 20px',
  margin: '10px 0',
  borderRadius: '25px',
  border: '1px solid #E0E0E0',
  fontSize: '16px',
  boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
  outline: 'none',
  backgroundColor: 'white',
}

const passwordInputContainer: React.CSSProperties = {
  ...inputStyle,
  display: 'flex',
  alignItems: 'center',
  paddingRight: '10px',
}

const togglePasswordVisibilityStyle: React.CSSProperties = {
  fontSize: '18px',
  color: '#999',
  cursor: 'pointer',
  marginLeft: '10px',
}

const forgotPasswordStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#4CAF50',
  alignSelf: 'flex-end',
  marginRight: '20px',
  marginBottom: '30px',
  cursor: 'pointer',
}

const primaryButtonStyle: React.CSSProperties = {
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
  marginBottom: '15px',
}

const secondaryButtonStyle: React.CSSProperties = {
  backgroundColor: '#A3E3CC',
  color: '#333',
  padding: '15px 40px',
  borderRadius: '30px',
  border: 'none',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
  transition: 'background-color 0.3s ease',
  width: 'calc(100% - 40px)',
}

export default LoginScreen