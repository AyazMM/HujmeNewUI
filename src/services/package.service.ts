import api from "../lib/api";
import type {
  Package,
  PackageSearchParams,
  PackageHotel,
  PackageAirline,
  PackageFacility,
} from "../types/api";

export async function searchPackages(params: PackageSearchParams = {}): Promise<Package[]> {
  const res = await api.get<Package[]>("/packages/search", { params });
  return res.data;
}

export async function getPackage(packageId: number): Promise<Package> {
  const res = await api.get(`/packages/${packageId}`);
  // API wraps single-resource responses: { success, data: { ... } }
  return res.data?.data ?? res.data;
}

export async function getPackagesByAgent(agentId: number): Promise<Package[]> {
  const res = await api.get<Package[]>(`/packages/byAgent/${agentId}`);
  return res.data;
}

export async function getPackageFilters(params: PackageSearchParams = {}) {
  const res = await api.get("/packages/package-filters", { params });
  return res.data;
}

export async function getPackageHotels(packageId: number): Promise<PackageHotel[]> {
  const res = await api.get<PackageHotel[]>(`/package-hotels/byPackage/${packageId}`);
  return res.data;
}

export async function getPackageAirlines(packageId: number): Promise<PackageAirline[]> {
  const res = await api.get<PackageAirline[]>(`/package-airlines/byPackage/${packageId}`);
  return res.data;
}

export async function getPackageFacilities(packageId: number): Promise<PackageFacility[]> {
  const res = await api.get<PackageFacility[]>(`/package-facilities/byPackage/${packageId}`);
  return res.data;
}

export async function createPackage(data: Partial<Package>): Promise<Package> {
  const res = await api.post<Package>("/packages", data);
  return res.data;
}

export async function deletePackage(packageId: number): Promise<void> {
  await api.delete(`/packages/${packageId}`);
}
