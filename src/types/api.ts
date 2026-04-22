// ── Auth ──

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    userId: number;
    role: string;
    firstName: string;
    lastName: string;
  };
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  role: string;
}

export interface SignupResponse {
  userId: number;
  message: string;
}

// ── OTP ──

export interface OtpResponse {
  success: boolean;
  message: string;
}

// ── User ──

export interface UserProfile {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}

// ── Agent ──

export interface AgentRegisterRequest {
  userId: number;
  agencyName: string;
  contactPerson: string;
  agencyEmail: string;
  agencyPhone: string;
  address: string;
  stateId: number;
  cityId: number;
  experience: string;
}

export interface AgentProfile {
  agentId: number;
  userId: number;
  agencyName: string;
  contactPerson: string;
  agencyEmail: string;
  agencyPhone: string;
  address: string;
  stateId: number;
  cityId: number;
  experience: string;
  certification: string;
  description: string;
  website: string;
  agentStatus: string;
}

// ── Location ──

export interface LocationItem {
  countryId?: number;
  stateId?: number;
  cityId?: number;
  countryName?: string;
  stateName?: string;
  cityName?: string;
}

// ── Lookups ──

export interface LookupItem {
  lookupId: number;
  lookupName: string;
}

// ── Auth User (stored in context) ──

export interface AuthUser {
  userId: number;
  firstName: string;
  lastName: string;
  role: string;
}

// ── Package ──

export interface Package {
  packageId: number;
  agentId: number;
  packageName: string;
  packageType: string;
  travelType: string;
  roomType: string;
  description: string;
  price: number;
  originalPrice: number;
  minBookingAmt: number;
  duration: string;
  departureDate: string;
  arrivalDate: string;
  departureTime: string;
  arrivalTime: string;
  flightStops: number;
  totalSeats: number;
  availableSeats?: number;
  notes: string;
  countryId: number;
  stateId: number;
  cityId: number;
  rating?: number;
  reviewCount?: number;
  viewCount?: number;
  status?: string;
  createdAt?: string;
}

export interface PackageSearchParams {
  countryId?: number;
  stateId?: number;
  cityId?: number;
  type?: number;
  sortBy?: string;
  sortOrder?: string;
}

// ── Package-Hotel ──

export interface PackageHotel {
  packageHotelId: number;
  packageId: number;
  hotelId: number;
  hotelName?: string;
  hotelRating?: number;
  address?: string;
  distance?: string;
  checkInDate: string;
  checkOutDate: string;
  roomCount?: number;
  roomType?: string;
  amenities?: string[];
  cityName?: string;
  latitude?: number;
  longitude?: number;
}

// ── Package-Airline ──

export interface PackageAirline {
  packageAirlineId: number;
  packageId: number;
  airline: string;
  flightNumber: string;
  flightClass: string;
  departureCity: string;
  departureAirport?: string;
  departureDate: string;
  departureTime: string;
  arrivalCity: string;
  arrivalAirport?: string;
  arrivalDate: string;
  arrivalTime: string;
  stops?: number;
}

// ── Package-Facility ──

export interface PackageFacility {
  packageFacilityId: number;
  packageId: number;
  facilityId: number;
  facilityName?: string;
  description?: string;
  featured?: boolean;
}

// ── Facility ──

export interface Facility {
  facilityId: number;
  facilityName: string;
  description?: string;
}

// ── Review ──

export interface Review {
  reviewId: number;
  agentId: number;
  bookingId: number;
  userId: number;
  rating: number;
  comment: string;
  createdAt: string;
  userName?: string;
}

// ── Booking ──

export interface Booking {
  bookingId: number;
  packageId: number;
  userId: number;
  totalAmt: number;
  travelerCount: number;
  bookingStatus?: string;
  createdAt?: string;
}

// ── Traveler ──

export interface Traveler {
  travelerId: number;
  bookingId: number;
  firstName: string;
  middleName?: string;
  lastName: string;
  emailId: string;
  phoneNumber: string;
  gender: string;
  nationality: string;
  dateOfBirth: string;
  passportNumber: string;
  passportIssueDate?: string;
  passportExpiryDate?: string;
  visaStatus: string;
  visaType?: string;
}

// ── Document ──

export interface TravelerDocument {
  documentId: number;
  travelerId: number;
  bookingId: number;
  documentType: string;
  fileName: string;
  fileExtension: string;
  documentStatus: string;
  createdAt: string;
  remarks?: string;
}

// ── Subscription ──

export interface Subscription {
  subscriptionId: number;
  subscriptionName: string;
  price: number;
  validityMonths: number;
  maxPackages: number;
  seatLimit: number;
}

export interface AgentSubscription {
  agentSubscriptionId: number;
  agentId: number;
  subscriptionId: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  packagesUsed: number;
  seatsUsed: number;
}

// ── Generic API Error ──

export interface ApiError {
  message?: string;
  errorMessage?: string;
  status?: number;
}
