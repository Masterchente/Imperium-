import fetch from "node-fetch"
import express from "express"

const app = express()

app.post("/generate-payment", async (req: express.Request, res: express.Response) => {
  const { amount, description, walletUrl, apiKey } = req.body;

  if (!amount || !walletUrl || !apiKey) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  try {
    const valueInCents = Math.round(parseFloat(amount) * 100)

    const response = await fetch(`${walletUrl}/incoming-payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        incoming_amount: {
          value: valueInCents.toString(),
          assetCode: "USD",
          assetScale: 2
        },
        description: description || "Pago generado con Imperium"
      })
    });

    if (!response.ok) {
      const errorText = await response.text()
      return res.status(500).json({ error: "Error al crear el payment", details: errorText })
    }

    const result = await response.json() as { id: string }
    console.log("✅ Payment creado:", result)

    return res.status(200).json({ paymentUrl: result.id })
  } catch (error) {
    console.error("❌ Error al conectar con la API:", error)
    return res.status(500).json({ error: "Error de servidor", details: error })
  }
});
