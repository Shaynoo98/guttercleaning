import {
  type QuoteRequest, type InsertQuoteRequest,
  type Review, type InsertReview,
  quoteRequests, reviews,
} from "../shared/schema";
import { db } from "./_db";
import { eq, desc } from "drizzle-orm";

export async function createQuoteRequest(data: InsertQuoteRequest): Promise<QuoteRequest> {
  const [quote] = await db.insert(quoteRequests).values(data).returning();
  return quote;
}

export async function getQuoteRequests(): Promise<QuoteRequest[]> {
  return db.select().from(quoteRequests).orderBy(desc(quoteRequests.createdAt));
}

export async function createReview(data: InsertReview): Promise<Review> {
  const [review] = await db.insert(reviews).values(data).returning();
  return review;
}

export async function getApprovedReviews(): Promise<Review[]> {
  return db.select().from(reviews).where(eq(reviews.approved, true)).orderBy(desc(reviews.createdAt));
}

export async function getAllReviews(): Promise<Review[]> {
  return db.select().from(reviews).orderBy(desc(reviews.createdAt));
}

export async function approveReview(id: number): Promise<Review | undefined> {
  const [review] = await db.update(reviews).set({ approved: true }).where(eq(reviews.id, id)).returning();
  return review;
}

export async function deleteReview(id: number): Promise<void> {
  await db.delete(reviews).where(eq(reviews.id, id));
}
