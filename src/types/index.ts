export interface Account {
  id: string
  nickname: string
  openPaymentsLink: string
  isDefault: boolean
  createdAt: string
}

export interface Transaction {
  id: string
  accountId: string
  amount: number
  type: 'payment' | 'charge'
  description?: string
  createdAt: string
}

export interface QRPayment {
  amount: number
  accountId: string
  qrCode?: string // TODO: Generate QR code on backend
}