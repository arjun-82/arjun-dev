import { handleEnquirySubmission } from "../../server/sendEnquiryHandler.mjs"

export const config = {
  path: "/send-enquiry",
}

export default async function handler(req) {
  if (req.method !== "POST") {
    return Response.json({ success: false, message: "Method not allowed" }, { status: 405 })
  }

  let payload
  try {
    payload = await req.json()
  } catch {
    return Response.json({ success: false, message: "Invalid JSON payload" }, { status: 400 })
  }

  const result = await handleEnquirySubmission(payload, process.env.RESEND_API_KEY)
  return Response.json(result.body, { status: result.status })
}
