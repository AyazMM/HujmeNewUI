import api from "../lib/api";
import type { LocationItem, LookupItem } from "../types/api";

export async function getCountries(): Promise<LocationItem[]> {
  const res = await api.get<LocationItem[]>("/countries");
  return res.data;
}

export async function getStatesByCountry(countryId: number): Promise<LocationItem[]> {
  const res = await api.get<LocationItem[]>(`/states/byCountry/${countryId}`);
  return res.data;
}

export async function getCitiesByState(stateId: number): Promise<LocationItem[]> {
  const res = await api.get<LocationItem[]>(`/cities/byState/${stateId}`);
  return res.data;
}

export async function getLookup(type: string): Promise<LookupItem[]> {
  const res = await api.get<LookupItem[]>(`/lookups/${type}`);
  return res.data;
}
