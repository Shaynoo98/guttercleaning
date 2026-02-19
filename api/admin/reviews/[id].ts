import type { VercelRequest, VercelResponse } from "@vercel/node";
import { deleteReview } from "../../_storage";
import { requireAdmin } from "../../_auth";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!requireAdmin(req)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const id = parseInt(req.query.id as string);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid review ID" });
  }

  try {
    await deleteReview(id);
    return res.json({ success: true });
  } catch (error) {
    console.error("Error deleting review:", error);
    return res.status(500).json({ message: "Failed to delete review" });
  }
}
