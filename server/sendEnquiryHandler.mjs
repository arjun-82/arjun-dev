const RESEND_URL = "https://api.resend.com/emails"
const DEFAULT_RECIPIENT_EMAIL = "arjunoffical.tech@gmail.com"
const DEFAULT_FROM_EMAIL = "onboarding@resend.dev"

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function buildEnquiryEmail({ name, email, phone, topic, message }) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safePhone = phone ? escapeHtml(phone) : "Not provided"
  const safeTopic = topic ? escapeHtml(topic) : "General Enquiry"
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />")
  const subject = `${topic ? `[${topic}] ` : ""}Portfolio Enquiry from ${name}`
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`
  const receivedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  })

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#ecebe7;color:#242426;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#ecebe7;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dcdad2;">
            <tr>
              <td style="background-color:#2b2b2e;padding:28px 32px;">
                <div style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:rgba(125,132,239,0.18);border:1px solid #7d84ef;color:#c7caff;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">
                  ${safeTopic}
                </div>
                <h1 style="margin:14px 0 6px;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:28px;line-height:1.15;color:#ecebe7;">
                  New note from ${safeName}
                </h1>
                <p style="margin:0;font-size:13px;color:#b2b0a9;">
                  Received ${escapeHtml(receivedAt)} IST
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:28px 32px 12px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #eceae4;width:110px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#767570;">
                      From
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #eceae4;font-size:15px;font-weight:500;color:#242426;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #eceae4;width:110px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#767570;">
                      Email
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #eceae4;font-size:15px;">
                      <a href="mailto:${safeEmail}" style="color:#5b63d8;text-decoration:none;font-weight:500;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #eceae4;width:110px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#767570;">
                      Phone
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #eceae4;font-size:15px;color:${phone ? "#242426" : "#8c8b85"};">
                      ${safePhone}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:16px 32px 24px;">
                <div style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#767570;margin-bottom:10px;">
                  Message
                </div>
                <div style="background-color:#f7f6f3;border-left:3px solid #7d84ef;border-radius:0 10px 10px 0;padding:18px 20px;font-size:15px;line-height:1.65;color:#242426;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:4px 32px 30px;">
                <a href="${replyHref}" style="display:inline-block;background-color:#7d84ef;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 22px;border-radius:999px;">
                  Reply to ${safeName} &rarr;
                </a>
              </td>
            </tr>

            <tr>
              <td style="background-color:#f7f6f3;padding:16px 32px;border-top:1px solid #eceae4;font-size:12px;color:#767570;">
                Sent from <strong>Arjun C.</strong> &middot; Portfolio Contact Form
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `NEW PORTFOLIO ENQUIRY (${topic || "General"})`,
    `Received: ${receivedAt} IST`,
    "",
    `From:  ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n")

  return { subject, html, text }
}

/**
 * Validates an enquiry payload and forwards it through the Resend REST API.
 * Keeps the API key strictly on the server side.
 */
export async function handleEnquirySubmission(payload, apiKey) {
  const name = typeof payload?.name === "string" ? payload.name.trim() : ""
  const email = typeof payload?.email === "string" ? payload.email.trim() : ""
  const phone = typeof payload?.phone === "string" ? payload.phone.trim() : ""
  const topic = typeof payload?.topic === "string" ? payload.topic.trim() : ""
  const message = typeof payload?.message === "string" ? payload.message.trim() : ""

  if (!name || !email || !message) {
    return {
      status: 400,
      body: { success: false, message: "Required fields are missing" },
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: 400,
      body: { success: false, message: "Please provide a valid email address" },
    }
  }

  if (!apiKey) {
    return {
      status: 500,
      body: { success: false, message: "Email service is not configured on the server" },
    }
  }

  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || DEFAULT_FROM_EMAIL
  const recipientEmail = process.env.ENQUIRY_TO_EMAIL || DEFAULT_RECIPIENT_EMAIL
  const { subject, html, text } = buildEnquiryEmail({ name, email, phone, topic, message })

  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        subject,
        reply_to: email,
        html,
        text,
      }),
    })

    const data = await res.json().catch(() => null)

    if (!res.ok) {
      return {
        status: 400,
        body: {
          success: false,
          message: data?.message || "Failed to send enquiry",
        },
      }
    }

    return {
      status: 200,
      body: {
        success: true,
        message: "Enquiry submitted successfully",
        id: data?.id,
      },
    }
  } catch {
    return {
      status: 500,
      body: { success: false, message: "Something went wrong" },
    }
  }
}

/** Handles a Node HTTP / Connect POST request for /send-enquiry. */
export async function handleNodeEnquiryRequest(req, res, apiKey) {
  let rawBody = ""
  for await (const chunk of req) {
    rawBody += chunk
    if (rawBody.length > 100_000) {
      res.writeHead(413, { "Content-Type": "application/json" })
      res.end(JSON.stringify({ success: false, message: "Payload too large" }))
      return
    }
  }

  let payload
  try {
    payload = JSON.parse(rawBody || "{}")
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ success: false, message: "Invalid JSON payload" }))
    return
  }

  const result = await handleEnquirySubmission(payload, apiKey)
  res.writeHead(result.status, { "Content-Type": "application/json" })
  res.end(JSON.stringify(result.body))
}
