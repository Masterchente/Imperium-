import { useState } from 'react'
import type { QRPayment } from '../types'
import { supabase } from '../lib/supabase'

const QRGenerator = () => {
  const [amount, setAmount] = useState('')
  const [qrCode, setQrCode] = useState<string | null>(null)

  const handleGenerateQR = async () => {
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    // TODO: Generate QR code for payment
    // Use a QR code library to generate QR with payment data
    // const qrData = `payment:${numAmount}:accountId`
    // const qrImage = generateQR(qrData)
    // setQrCode(qrImage)

    // TODO: Save QR payment request to Supabase
    // const { data, error } = await supabase.from('qr_payments').insert([{ amount: numAmount, accountId: 'default' }])

    alert('QR generation functionality to be implemented')
    setQrCode('mock-qr-code-url') // Placeholder
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Generate Payment QR</h1>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="amount">Amount to Charge</label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
        />
      </div>
      <button onClick={handleGenerateQR}>Generate QR</button>
      {qrCode && (
        <div style={{ marginTop: '2rem' }}>
          <h2>QR Code</h2>
          <img src={qrCode} alt="Payment QR Code" style={{ maxWidth: '200px' }} />
        </div>
      )}
    </div>
  )
}

export default QRGenerator