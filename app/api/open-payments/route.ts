import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import crypto from "crypto"

export async function POST(req: Request) {
  try {
    const { walletUrl } = await req.json()

    // 1. Cargar la clave privada
    const privateKey = fs.readFileSync(
      "private.Key",
      "utf-8"
    )

    // 2. Simular autenticación básica (esto es simplificado, en realidad es GNAP/JWT)
    // Aquí deberías generar un JWT firmado con tu privateKey
    const fakeToken = crypto.randomBytes(16).toString("hex")

    // 3. Llamar al Payment Pointer URL
    const pointerUrl = walletUrl.replace("$", "https://")
    const res = await fetch(pointerUrl, {
      headers: {
        Accept: "application/json",
      },
    })

    if (!res.ok) {
      return NextResponse.json(
        { error: "Wallet no válida o no responde" },
        { status: 400 }
      )
    }

    const data = await res.json()
    return NextResponse.json({ success: true, wallet: data })
  } catch (err) {
    console.error("Error en API route:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
