import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getAllReviews } from "../../_storage";
import { requireAdmin } from "../../_auth";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!requireAdmin(req)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const reviews = await getAllReviews();
    return res.json(reviews);
  } catch (error) {
    console.error("Error fetching all reviews:", error);
    return res.status(500).json({ message: "Failed to fetch reviews" });
  }
}
