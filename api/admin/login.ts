import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createAdminToken } from "../_auth";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { username, password } = req.body;
  const adminUser = process.env.ADMIN_USERNAME || "admin";
  const adminPass = process.env.ADMIN_PASSWORD;

  if (!adminPass) {
    return res.status(500).json({ message: "Admin password not configured" });
  }

  if (username === adminUser && password === adminPass) {
    const token = createAdminToken();
    return res.json({ success: true, token });
  }

  return res.status(401).json({ message: "Invalid username or password" });
}
