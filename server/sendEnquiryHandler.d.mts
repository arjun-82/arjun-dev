import type { IncomingMessage, ServerResponse } from "node:http"

export type EnquiryResult = {
  status: number
  body: {
    success: boolean
    message: string
    id?: string
  }
}

export function handleEnquirySubmission(payload: unknown, apiKey?: string): Promise<EnquiryResult>
export function handleNodeEnquiryRequest(req: IncomingMessage, res: ServerResponse, apiKey?: string): Promise<void>
