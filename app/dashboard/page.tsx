"use client"

import { useState, useEffect } from "react"
import { ImperiumLogo } from "@/components/imperium-logo"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Search, Settings, User, Edit, Trash2, Plus } from "lucide-react"
import Image from 'next/image'
import { supabase } from '@/lib/supabaseClient'

interface Transaction {
  id: number,
  amount: number,
  currency: string,
  type: string,
}

function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export default function DashboardPage() {
  const [wallets, setWallets] = useState([
    { id: 1, name: "Wallet 1", balance: "MXN$ 590", color: "[#35524A]" },
    { id: 2, name: "Wallet 2", balance: "MXN$ 10", color: "[#F2BF27]" },
  ])

  const [transactions, setTransactions] = useState<Transaction[]>([])

  const loadTransactions = async () => {
    const { data: { user } } = await supabase.auth.getUser()

    if(!user?.id) throw new Error("User not Found")

    const { data, error} = await supabase
      .from("transactions")
      .select("id, amount, currency, type")
      .order("created_at", { ascending: false })
      .eq("user_id", user.id)
      .limit(3)

    if (error) throw error

    setTransactions(data)
  }

  useEffect(() => {
    loadTransactions()
  }, [])
  // Estados para modales
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [editingWallet, setEditingWallet] = useState<any>(null)
  const [newName, setNewName] = useState("")
  const [newColor, setNewColor] = useState("#34D399")
  const [walletToDelete, setWalletToDelete] = useState<any>(null)

  // 🔹 1. Traer wallets del usuario autenticado
  useEffect(() => {
    const fetchWallets = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        alert("Debes iniciar sesión")
        return
      }

      const { data, error } = await supabase
        .from("wallets")
        .select("*")
        .eq("user_id", user.id)

      if (error) {
        console.error("Error al traer wallets:", error)
      } else {
        setWallets(data)
      }
    }

    fetchWallets()
  }, [])

  // 🔹 2. Abrir modal de edición
  const openEditModal = (wallet: any) => {
    setEditingWallet(wallet)
    setNewName(wallet.name)
    setNewColor(wallet.color)
    setIsEditOpen(true)
  }

  // 🔹 3. Guardar cambios
  const handleSave = async () => {
    if (!editingWallet) return

    const { error } = await supabase
      .from("wallets")
      .update({ name: newName, color: newColor })
      .eq("id", editingWallet.id)

    if (error) {
      alert("Error al actualizar la wallet")
      console.error(error)
    } else {
      setWallets(wallets.map((w) => (w.id === editingWallet.id ? { ...w, name: newName, color: newColor } : w)))
      setIsEditOpen(false)
    }
  }

  // 🔹 4. Abrir modal de borrar
  const openDeleteModal = (wallet: any) => {
    setWalletToDelete(wallet)
    setIsDeleteOpen(true)
  }

  // 🔹 5. Confirmar borrar
  const handleDelete = async () => {
    if (!walletToDelete) return

    const { error } = await supabase.from("wallets").delete().eq("id", walletToDelete.id)

    if (error) {
      alert("Error al borrar la wallet")
      console.error(error)
    } else {
      setWallets(wallets.filter((w) => w.id !== walletToDelete.id))
      setIsDeleteOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between z-2">
        <div className="flex items-center space-x-3">
          <ImperiumLogo className="w-8 h-8" src="/imperium-logo-wText.png" />
          <span className="text-gray-400 text-[14px]">Imperium</span>
        </div>
        <div className="flex items-center space-x-3">
          <Search className="w-5 h-5 text-[#627C85]" />
          <Settings className="w-5 h-5 text-[#627C85]" />
          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      <div className="relative p-4 space-y-6 z-20">
        {/* Add Wallet Section */}
        <Card
          onClick={() => (window.location.href = "/Register-wallet")}
          className="bg-card/61 hover:bg-card py-1 px-6 rounded-full cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="font-medium text-[23px] text-secondary">Agregar Wallet</span>
            <div className="w-8 h-8 rounded-full border border-white border-4 flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" strokeWidth={4} />
            </div>
          </div>
        </Card>

        {/* Wallets reales */}
        <div className="space-y-2 m-3">
          {wallets.length === 0 ? (
            <p className="text-gray-500 text-center">No tienes wallets registradas</p>
          ) : (
            wallets.map((wallet) => (
              <div key={wallet.id} className="flex items-center justify-between bg-white shadow p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full" style={{ backgroundColor: wallet.color }}></div>
                  <span className="font-medium text-[20px]">{wallet.name}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <button onClick={() => openEditModal(wallet)} className="flex items-center space-x-1 text-blue-600 text-sm">
                    <Edit size={14} /> <span>Editar</span>
                  </button>
                  <button onClick={() => openDeleteModal(wallet)} className="flex items-center space-x-1 text-red-600 text-sm">
                    <Trash2 size={14} /> <span>Borrar</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => (window.location.href = "/pay")}
            className="bg-white hover:bg-card/20 rounded-xl flex flex-col items-center space-y-2 h-full shadow-lg"
          >
            <Image src="/scan.svg" alt="Logo de Scan" width={64} height={57} />
            <span className="text-[15px] text-secondary">Pagar</span>
          </Button>

          <Button
            onClick={() => (window.location.href = "/receive")}
            className="bg-white hover:bg-card/20 rounded-xl flex flex-col items-center space-y-2 h-full shadow-lg"
          >
            <Image src="/pay-code-scan.svg" alt="Logo de QR Get" width={64} height={57} />
            <span className="text-[15px] text-secondary">Recibir</span>
          </Button>
        </div>

        {/* News Section */}
        <div className="space-y-3">
          <h3 className="text-[23px] font-semibold text-secondary">Noticias para ti</h3>
          <Card className="bg-card p-4 rounded-sm text-white">
            <div className="w-full flex justify-end -mt-12">
              <Image src="/sitting-1.svg" alt="Sitting Image" width={80} height={69} />
            </div>
            <div className="flex items-center space-x-3">
              <Image className="-mt-4" src="/phone-add.png" alt="Phone image" width={78} height={78} />
              <div className="-mt-4 space-y-3">
                <p className="text-[13px]">Adquiere tu Iphone 17 a 6 meses sin intereses con IMPERIUM</p>
                <Button className="bg-[#E27400] hover:bg-orange-600 text-white text-xs rounded-lg h-6 w-1/2">
                  Leer más
                </Button>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8"></div>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-2">
          <div
            className="flex items-center justify-between hover:bg-card/20 rounded-lg px-2 py-1"
            onClick={() => (window.location.href = "/transactions")}
          >
            <h3 className="font-semibold text-[20px] text-secondary">Últimos movimientos</h3>
            <div className="text-[20px] text-secondary mr-2">{">"}</div>
          </div>
          <div className="bg-[#DDF2E8] rounded-xl p-8">
            <Card className="bg-white p-4 rounded-xl space-y-1 shadow-lg shadow-black/30">
              {transactions.length > 0 ? transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <span className={`font-medium ${transaction.type === "income" ? "text-green-500" : "text-red-500"}`}>{formatCurrency(transaction.amount, transaction.currency)}</span>
                </div>
              )) : (
                <div className="flex items-center space-x-3">
                  <p>No hay transacciones recientes ...</p>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Decorative coins */}
        <div className="relative bottom-30 left-90 flex flex-col">
          <div className="w-14 h-14 bg-[#F2BF27]/75 rounded-full"></div>
          <div className="w-14 h-14 bg-[#F2BF27]/75 rounded-full ml-4 -mt-4"></div>
        </div>
      </div>

      <div className="flex relative overflow-hidden h-30 -mt-40 z-0">
        <div className="absolute w-80 h-80 bg-[#E0FFE9] rounded-full -ml-20"></div>
        <div className="absolute w-80 h-80 bg-[#B0F1CE] rounded-full ml-20"></div>
        <div className="absolute w-80 h-80 bg-[#779CAB] rounded-full ml-60"></div>
      </div>

      {/* Modal Editar */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Wallet</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nuevo nombre" />
            <Input type="color" value={newColor} onChange={(e) => setNewColor(e.target.value)} className="w-16 h-10 cursor-pointer" />
          </div>
          <DialogFooter>
            <Button onClick={() => setIsEditOpen(false)} variant="outline">Cancelar</Button>
            <Button onClick={handleSave}>Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Borrar */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar Wallet?</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600">Esta acción también eliminará sus transacciones asociadas.</p>
          <DialogFooter>
            <Button onClick={() => setIsDeleteOpen(false)} variant="outline">Cancelar</Button>
            <Button onClick={handleDelete} className="bg-red-600 hover:bg-red-700">Eliminar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
