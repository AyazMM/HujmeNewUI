import api from "../lib/api";
import type { Booking, Traveler, TravelerDocument } from "../types/api";

// ── Bookings ──

export async function createBooking(data: {
  totalAmt: number;
  travelerCount: number;
  packageId: number;
  userId: number;
}): Promise<Booking> {
  const res = await api.post<Booking>("/bookings", data);
  return res.data;
}

export async function getBooking(bookingId: number): Promise<Booking> {
  const res = await api.get<Booking>(`/bookings/${bookingId}`);
  return res.data;
}

export async function getBookingsByUser(userId: number): Promise<Booking[]> {
  const res = await api.get<Booking[]>(`/bookings/byUser/${userId}`);
  return res.data;
}

export async function updateBooking(bookingId: number, data: Partial<Booking>): Promise<Booking> {
  const res = await api.put<Booking>(`/bookings/${bookingId}`, data);
  return res.data;
}

// ── Travelers ──

export async function addTraveler(data: Omit<Traveler, "travelerId">): Promise<Traveler> {
  const res = await api.post<Traveler>("/travelers", data);
  return res.data;
}

export async function getTravelersByBooking(bookingId: number): Promise<Traveler[]> {
  const res = await api.get<Traveler[]>(`/travelers/byBooking/${bookingId}`);
  return res.data;
}

export async function deleteTraveler(travelerId: number): Promise<void> {
  await api.delete(`/travelers/${travelerId}`);
}

// ── Documents ──

export async function uploadDocument(formData: FormData): Promise<{ message: string }> {
  const res = await api.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function getDocumentsByBooking(bookingId: number): Promise<TravelerDocument[]> {
  const res = await api.get<TravelerDocument[]>(`/documents/byBooking/${bookingId}`);
  return res.data;
}

export async function viewDocument(documentId: number, mode: "inline" | "download" = "inline"): Promise<Blob> {
  const res = await api.get(`/documents/view/${documentId}`, {
    params: { mode },
    responseType: "blob",
  });
  return res.data;
}

export async function deleteDocument(documentId: number): Promise<void> {
  await api.delete(`/documents/${documentId}`);
}
