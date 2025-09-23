import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import WelcomeScreen from './pages/WelcomeScreen'
import LoginScreen from './pages/LoginScreen'
import RegisterScreen from './pages/RegisterScreen'
import HomeScreen from './pages/HomeScreen'
import PayScreen from './pages/PayScreen'
import ConfirmPaymentScreen from './pages/ConfirmPaymentScreen'
import PaymentSuccessScreen from './pages/PaymentSuccessScreen'
import ReceiveScreen from './pages/ReceiveScreen'
import MovementsScreen from './pages/MovementsScreen'
import './App.css'

function App() {
  return (
    <Router>
      <div style={appContainerStyle}>
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/pay" element={<PayScreen />} />
          <Route path="/confirm-payment" element={<ConfirmPaymentScreen />} />
          <Route path="/payment-success" element={<PaymentSuccessScreen />} />
          <Route path="/receive" element={<ReceiveScreen />} />
          <Route path="/movements" element={<MovementsScreen />} />
        </Routes>
      </div>
    </Router>
  )
}

const appContainerStyle: React.CSSProperties = {
  fontFamily: 'Arial, sans-serif',
  width: '100%',
  maxWidth: '400px',
  margin: '0 auto',
  border: '1px solid #ccc',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#f8f8f8',
}

export default App
