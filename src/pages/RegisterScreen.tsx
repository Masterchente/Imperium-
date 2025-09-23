import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const RegisterScreen = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleRegister = () => {
    // TODO: Implement register logic
    navigate('/home')
  }

  return (
    <div style={pageStyle}>
      <AppHeader />
      <div style={contentStyle}>
        <div style={logoStyle}>LOGO</div>

        <input type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        <input type="text" placeholder="Apellidos" value={lastName} onChange={(e) => setLastName(e.target.value)} style={inputStyle} />
        <input type="number" placeholder="Edad" value={age} onChange={(e) => setAge(e.target.value)} style={inputStyle} />
        <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
        <div style={passwordInputContainer}>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ ...inputStyle, marginBottom: '0', flexGrow: 1 }}
          />
          <input type="checkbox" id="show-password" style={checkboxStyle} />
          <label htmlFor="show-password" style={checkboxLabelStyle}>Mostrar</label>
        </div>
        <p style={minCharsStyle}>Mín de 8 caracteres</p>
        <input type="password" placeholder="Confirme su contraseña" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={inputStyle} />

        <button style={primaryButtonStyle} onClick={handleRegister}>
          Regístrate
        </button>
        <p style={loginLinkStyle} onClick={() => navigate('/login')}>
          ¿Ya tiene cuenta? <span style={{ fontWeight: 'bold' }}>Inicia Ahora</span>
        </p>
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

const checkboxStyle: React.CSSProperties = {
  marginRight: '5px',
}

const checkboxLabelStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#6A6A6A',
}

const minCharsStyle: React.CSSProperties = {
  fontSize: '12px',
  color: '#999',
  alignSelf: 'flex-start',
  marginLeft: '25px',
  marginTop: '-5px',
  marginBottom: '10px',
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
  marginTop: '20px',
  marginBottom: '15px',
}

const loginLinkStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#6A6A6A',
  cursor: 'pointer',
  marginTop: '10px',
}

export default RegisterScreen