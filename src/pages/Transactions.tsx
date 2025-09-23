import { useState, useEffect } from 'react'
import type { Transaction } from '../types'
import { supabase } from '../lib/supabase'

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    // TODO: Fetch transactions from Supabase
    // const fetchTransactions = async () => {
    //   const { data, error } = await supabase.from('transactions').select('*')
    //   if (error) console.error(error)
    //   else setTransactions(data)
    // }
    // fetchTransactions()
    // Mock data
    setTransactions([
      { id: '1', accountId: '1', amount: 50, type: 'payment', description: 'Payment received', createdAt: new Date().toISOString() },
      { id: '2', accountId: '1', amount: 25, type: 'charge', description: 'Charge made', createdAt: new Date().toISOString() }
    ])
  }, [])

  const handleScanQR = () => {
    // TODO: Implement QR scanning logic
    // Use a QR scanner library to scan QR code and extract payment data
    // Then add transaction to Supabase
    alert('QR scanning functionality to be implemented')
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Transactions</h1>
      <button onClick={handleScanQR}>Scan QR for Payment</button>
      <div style={{ marginTop: '2rem' }}>
        <h2>Transaction History</h2>
        {transactions.map(transaction => (
          <div key={transaction.id} style={{ border: '1px solid var(--slate-gray)', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}>
            <p><strong>{transaction.type === 'payment' ? 'Received' : 'Charged'}:</strong> ${transaction.amount}</p>
            <p>{transaction.description}</p>
            <p>{new Date(transaction.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Transactions