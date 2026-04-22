import api from "../lib/api";
import type { UserProfile } from "../types/api";

export async function getUser(userId: number): Promise<UserProfile> {
  const res = await api.get<UserProfile>(`/users/${userId}`);
  return res.data;
}

export async function updateUser(userId: number, data: Partial<UserProfile>): Promise<UserProfile> {
  const res = await api.put<UserProfile>(`/users/${userId}`, data);
  return res.data;
}
