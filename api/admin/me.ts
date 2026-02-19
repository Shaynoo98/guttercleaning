import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireAdmin } from "../_auth";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  return res.json({ isAdmin: requireAdmin(req) });
}
