import type { VercelRequest, VercelResponse } from "@vercel/node";
import { insertReviewSchema } from "../shared/schema";
import { createReview, getApprovedReviews } from "./_storage";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "GET") {
    try {
      const reviews = await getApprovedReviews();
      return res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return res.status(500).json({ message: "Failed to fetch reviews" });
    }
  }

  if (req.method === "POST") {
    try {
      const data = insertReviewSchema.parse(req.body);
      if (data.rating < 1 || data.rating > 5) {
        return res.status(400).json({ message: "Rating must be between 1 and 5" });
      }
      const review = await createReview(data);
      return res.status(201).json(review);
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ message: validationError.message });
      }
      console.error("Error creating review:", error);
      return res.status(500).json({ message: "Failed to submit review" });
    }
  }

  return res.status(405).json({ message: "Method not allowed" });
}
