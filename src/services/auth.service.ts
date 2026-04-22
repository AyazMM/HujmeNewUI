import api from "../lib/api";
import type { LoginRequest, LoginResponse, SignupRequest, SignupResponse } from "../types/api";

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const res = await api.post<LoginResponse>("/auth/login", data);
  return res.data;
}

export async function signup(data: SignupRequest): Promise<SignupResponse> {
  const res = await api.post<SignupResponse>("/auth/signup", data);
  return res.data;
}

export async function forgotPassword(email: string): Promise<{ message: string }> {
  const res = await api.post("/auth/forgot-password", { email });
  return res.data;
}

export async function resetPassword(email: string, token: string, newPassword: string): Promise<{ message: string }> {
  const res = await api.post("/auth/reset-password", { email, token, newPassword });
  return res.data;
}
