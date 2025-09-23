import{createAuthenticatedClient}from "@interledger/open-payments"
import fs from "fs"
const privatekey=fs.readFileSync("private.key", "utf8")
export const client =  createAuthenticatedClient({
    walletAddressUrl: "", // Make sure the wallet address starts with https:// (not $), and has no trailing slashes
    privateKey: "private.key",
    keyId: "c7039518-9632-4275-8d88-038f9efa0ee5",
});