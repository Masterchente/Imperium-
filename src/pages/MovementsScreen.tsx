import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const MovementsScreen = () => {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('Febrero 2022')

  const movementsData = [
    { id: 1, amount: 590, currency: 'R$', type: 'in' },
    { id: 2, amount: 10, currency: 'R$', type: 'in' },
    { id: 3, amount: 1500, currency: 'R$', type: 'out' },
    { id: 4, amount: 590, currency: 'R$', type: 'in' },
    { id: 5, amount: 29.90, currency: 'R$', type: 'in' },
    { id: 6, amount: 100000, currency: 'R$', type: 'in' },
    { id: 7, amount: 0.07, currency: 'R$', type: 'in' },
    { id: 8, amount: 100, currency: 'R$', type: 'in' },
    { id: 9, amount: 17000, currency: 'R$', type: 'out' },
  ]

  const getMovementColor = (type: string) => (type === 'in' ? '#4CAF50' : '#E57373')

  return (
    <div style={pageStyle}>
      <AppHeader title="Movimientos" showBackButton />
      <div style={contentStyle}>
        <div style={filterContainerStyle}>
          <label htmlFor="filter-select" style={filterLabelStyle}>Filtrar por:</label>
          <select
            id="filter-select"
            style={filterSelectStyle}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="Febrero 2022">Febrero 2022</option>
            <option value="Enero 2022">Enero 2022</option>
            <option value="Marzo 2022">Marzo 2022</option>
          </select>
        </div>

        <div style={monthHeaderStyle}>
          {filter}
        </div>

        <div style={movementsListStyle}>
          {movementsData.map(movement => (
            <div key={movement.id} style={movementItemStyle}>
              <span style={{ ...movementDotStyle, backgroundColor: getMovementColor(movement.type) }}></span>
              <span style={{ color: getMovementColor(movement.type) }}>
                {movement.type === 'out' ? '-' : ''}{movement.currency} {movement.amount}
              </span>
            </div>
          ))}
        </div>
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
  padding: '20px',
  flexGrow: 1,
}

const filterContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#D1D1D1',
  borderRadius: '10px',
  padding: '5px 15px',
  marginBottom: '20px',
  width: 'calc(100% - 30px)',
}

const filterLabelStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#333',
  marginRight: '10px',
}

const filterSelectStyle: React.CSSProperties = {
  flexGrow: 1,
  backgroundColor: 'transparent',
  border: 'none',
  fontSize: '16px',
  color: '#333',
  padding: '5px 0',
  outline: 'none',
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23333' class='bi bi-chevron-down' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 10px center',
}

const monthHeaderStyle: React.CSSProperties = {
  fontSize: '18px',
  fontWeight: 'bold',
  color: '#4A4A4A',
  marginBottom: '15px',
}

const movementsListStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '15px',
  padding: '20px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
}

const movementItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '15px',
  fontSize: '16px',
  fontWeight: 'bold',
}

const movementDotStyle: React.CSSProperties = {
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  marginRight: '10px',
}

export default MovementsScreen