import type { VercelRequest, VercelResponse } from "@vercel/node";
import { approveReview } from "../../../_storage";
import { requireAdmin } from "../../../_auth";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "PATCH") {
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
    const review = await approveReview(id);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    return res.json(review);
  } catch (error) {
    console.error("Error approving review:", error);
    return res.status(500).json({ message: "Failed to approve review" });
  }
}
