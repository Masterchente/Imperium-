import { useState, useEffect } from 'react'
import type { Account } from '../types'
import { supabase } from '../lib/supabase'

const Dashboard = () => {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    // TODO: Fetch accounts from Supabase
    // const fetchAccounts = async () => {
    //   const { data, error } = await supabase.from('accounts').select('*')
    //   if (error) console.error(error)
    //   else setAccounts(data)
    // }
    // fetchAccounts()
    // Mock data
    setAccounts([
      { id: '1', nickname: 'Main Account', openPaymentsLink: 'https://example.com/pay/1', isDefault: true, createdAt: new Date().toISOString() },
      { id: '2', nickname: 'Secondary', openPaymentsLink: 'https://example.com/pay/2', isDefault: false, createdAt: new Date().toISOString() }
    ])
  }, [])

  const handleSetDefault = (id: string) => {
    // TODO: Update default account in Supabase
    setAccounts(accounts.map(acc => ({ ...acc, isDefault: acc.id === id })))
  }

  const handleAddAccount = (nickname: string, link: string) => {
    // TODO: Add account to Supabase
    const newAccount: Account = {
      id: Date.now().toString(),
      nickname,
      openPaymentsLink: link,
      isDefault: accounts.length === 0,
      createdAt: new Date().toISOString()
    }
    setAccounts([...accounts, newAccount])
    setShowModal(false)
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Dashboard</h1>
      <button onClick={() => setShowModal(true)}>Add Account</button>
      <div style={{ marginTop: '2rem' }}>
        <h2>Accounts</h2>
        {accounts.map(account => (
          <div key={account.id} style={{ border: '1px solid var(--slate-gray)', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}>
            <h3>{account.nickname}</h3>
            <p>{account.openPaymentsLink}</p>
            {account.isDefault && <span style={{ color: 'var(--emerald)' }}>Default</span>}
            {!account.isDefault && <button onClick={() => handleSetDefault(account.id)}>Set as Default</button>}
          </div>
        ))}
      </div>
      {showModal && (
        <AddAccountModal onAdd={handleAddAccount} onClose={() => setShowModal(false)} />
      )}
    </div>
  )
}

const AddAccountModal = ({ onAdd, onClose }: { onAdd: (nickname: string, link: string) => void, onClose: () => void }) => {
  const [nickname, setNickname] = useState('')
  const [link, setLink] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd(nickname, link)
  }

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ backgroundColor: 'var(--alice-blue)', padding: '2rem', borderRadius: '8px', width: '90%', maxWidth: '400px' }}>
        <h2>Add New Account</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Nickname</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Open Payments Link</label>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            />
          </div>
          <button type="submit">Add Account</button>
          <button type="button" onClick={onClose} style={{ marginLeft: '1rem' }}>Cancel</button>
        </form>
      </div>
    </div>
  )
}

export default Dashboard