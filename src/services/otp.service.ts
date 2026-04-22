import api from "../lib/api";
import type { OtpResponse } from "../types/api";

export async function sendEmailOtp(email: string): Promise<OtpResponse> {
  const res = await api.post<OtpResponse>("/otp/email/send-otp", null, { params: { email } });
  return res.data;
}

export async function verifyEmailOtp(email: string, otp: string): Promise<OtpResponse> {
  const res = await api.post<OtpResponse>("/otp/email/verify-otp", null, { params: { email, otp } });
  return res.data;
}

export async function sendWhatsappOtp(phoneNumber: string): Promise<OtpResponse> {
  const res = await api.post<OtpResponse>("/otp/whatsapp/send-otp", null, { params: { phoneNumber } });
  return res.data;
}

export async function verifyWhatsappOtp(phoneNumber: string, otp: string): Promise<OtpResponse> {
  const res = await api.post<OtpResponse>("/otp/whatsapp/verify-otp", null, { params: { phoneNumber, otp } });
  return res.data;
}
