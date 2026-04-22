import api from "../lib/api";
import type { Review } from "../types/api";

export async function getReviewsByAgent(agentId: number): Promise<Review[]> {
  const res = await api.get<Review[]>(`/customer-reviews/byAgent/${agentId}`);
  return res.data;
}

export async function getReviewsByUser(userId: number): Promise<Review[]> {
  const res = await api.get<Review[]>(`/customer-reviews/byUser/${userId}`);
  return res.data;
}

export async function createReview(data: {
  agentId: number;
  bookingId: number;
  rating: number;
  comment: string;
  userId: number;
}): Promise<Review> {
  const res = await api.post<Review>("/customer-reviews", data);
  return res.data;
}
