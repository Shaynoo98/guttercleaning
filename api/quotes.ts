import type { VercelRequest, VercelResponse } from "@vercel/node";
import { insertQuoteRequestSchema } from "../shared/schema";
import { createQuoteRequest, getQuoteRequests } from "./_storage";
import { requireAdmin } from "./_auth";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "POST") {
    try {
      const data = insertQuoteRequestSchema.parse(req.body);
      const quote = await createQuoteRequest(data);
      return res.status(201).json(quote);
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ message: validationError.message });
      }
      console.error("Error creating quote request:", error);
      return res.status(500).json({ message: "Failed to submit quote request" });
    }
  }

  if (req.method === "GET") {
    if (!requireAdmin(req)) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    try {
      const quotes = await getQuoteRequests();
      return res.json(quotes);
    } catch (error) {
      console.error("Error fetching quote requests:", error);
      return res.status(500).json({ message: "Failed to fetch quote requests" });
    }
  }

  return res.status(405).json({ message: "Method not allowed" });
}
