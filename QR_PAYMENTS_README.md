# Generación de QR con Open Payments

Este sistema implementa la generación de códigos QR para pagos usando el protocolo Interledger y Open Payments.

## Flujo del Sistema

### 1. Página de Recepción (`/receive`)
- El usuario ingresa el monto y selecciona una wallet
- Se llama a la API `/api/generate-payment` para crear un incoming payment
- Se redirige a `/receive/qr` con los datos del payment

### 2. API Generate Payment (`/api/generate-payment`)
- Crea un incoming payment usando Open Payments API
- Devuelve los datos necesarios para el QR:
  - `walletURL`: URL del incoming payment creado
  - `amount`: Monto del pago
  - `description`: Descripción del pago  
  - `receivingAccount`: Cuenta que recibe el pago

### 3. Página QR (`/receive/qr`)
- Genera un código QR con los datos del payment
- El QR contiene un JSON con:
  ```json
  {
    "walletURL": "https://wallet.example.com/incoming-payments/123",
    "amount": 10.50,
    "description": "Pago IMPERIUM",
    "receivingAccount": "$ilp.wallet.example.com/user123"
  }
  ```

## Configuración Requerida

### Variables de Entorno
Crea un archivo `.env.local` con:

```env
WALLET_PRIVATE_KEY=your-private-key-here
WALLET_KEY_ID=your-key-id-here
```

### Modo de Desarrollo (Mock)
Si no tienes credenciales reales, el sistema funcionará en modo mock y creará URLs de prueba.

## Estructura de Datos del QR

El código QR contiene exactamente los datos que solicitaste:
- **walletURL**: URL del incoming payment para procesar el pago
- **amount**: Monto exacto del pago
- **description**: Descripción del pago
- **receivingAccount**: Cuenta destinataria

Quien escanee el QR verá estos datos y podrá decidir si acepta el pago.

## Ejemplo de Uso

1. Ve a `/receive`
2. Ingresa monto (ej: 10.50)
3. Selecciona una wallet de la lista
4. Haz clic en "Generar QR"
5. El sistema creará el incoming payment y mostrará el QR
6. Quien escanee el QR verá los datos del pago

## Próximos Pasos

Para completar el flujo de pagos, necesitarás implementar:
1. Scanner de QR en la app de envío
2. API para procesar outgoing payments  
3. Confirmación de pagos completados