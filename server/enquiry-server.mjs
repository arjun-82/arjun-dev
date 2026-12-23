import fs from "node:fs"
import http from "node:http"
import path from "node:path"
import { handleNodeEnquiryRequest } from "./sendEnquiryHandler.mjs"

function loadLocalEnv() {
  for (const filename of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), filename)
    if (!fs.existsSync(filePath)) continue
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/)
    for (const raw of lines) {
      const line = raw.trim()
      if (!line || line.startsWith("#")) continue
      const eq = line.indexOf("=")
      if (eq <= 0) continue
      const key = line.slice(0, eq).trim()
      let val = line.slice(eq + 1).trim()
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1)
      }
      if (!(key in process.env)) process.env[key] = val
    }
  }
}

loadLocalEnv()

const PORT = Number(process.env.PORT || 3001)

const server = http.createServer(async (req, res) => {
  const url = (req.url || "").split("?")[0]

  if (req.method === "POST" && url === "/send-enquiry") {
    await handleNodeEnquiryRequest(req, res, process.env.RESEND_API_KEY)
    return
  }

  res.writeHead(404, { "Content-Type": "application/json" })
  res.end(JSON.stringify({ success: false, message: "Not found" }))
})

server.listen(PORT, () => {
  console.log(`Enquiry API server listening on http://localhost:${PORT}/send-enquiry`)
})
