import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Icons } from "../lib/icons";
import { formatPrice } from "../lib/utils";
import { searchPackages } from "../services/package.service";
import type { Package } from "../types/api";
import Navbar from "../components/layout/navbar";
import Select from "../components/ui/Select";
import ImageCarousel from "../components/ui/ImageCarousel";
import AmenityChips from "../components/ui/AmenityChips";
import { HOTEL_IMAGES } from "../data/images";
import { useClickOutside } from "../hooks/useClickOutside";
import "../styles/search.css";

// ─── MOCK DATA (fallback) ───
const FALLBACK_PACKAGES = [
  {
    id: 1,
    name: "Premium Umrah",
    agency: "ABU Hajj & Umrah Tour Operator",
    verified: true,
    city: "Mumbai, Maharashtra",
    duration: "15 Days",
    dates: "10 Apr – 25 Apr 2026",
    type: "Regular Hajj",
    hotelStars: 5,
    hotelDistance: "150m from Haram",
    amenities: ["Zamzam Bottle", "Currency Exchange", "Doctor On Call", "Travel Insurance", "Visa Processing"],
    roomType: "Sharing (5+ Beds)",
    price: 90000,
    originalPrice: 95000,
    discount: 5,
    rating: 4.6,
    reviews: 128,
    totalSeats: 40,
    available: 32,
    airline: "Saudia",
    flightClass: "Economy",
    views: 1243,
    images: HOTEL_IMAGES.slice(0, 5),
  },
  {
    id: 2,
    name: "Express Umrah",
    agency: "ABU Hajj & Umrah Tour Operator",
    verified: true,
    city: "Mumbai, Maharashtra",
    duration: "15 Days",
    dates: "10 Apr – 25 Apr 2026",
    type: "Private Package",
    hotelStars: 4,
    hotelDistance: "250m from Haram",
    amenities: ["Airport Pickup", "Arabic Training", "Baggage Handling", "Bus Route Tracking"],
    roomType: "Double (2 Beds)",
    price: 110000,
    originalPrice: 120000,
    discount: 8,
    rating: 4.3,
    reviews: 86,
    totalSeats: 40,
    available: 40,
    airline: "Emirates",
    flightClass: "Economy",
    views: 876,
    images: HOTEL_IMAGES.slice(5, 10),
  },
  {
    id: 3,
    name: "Royal Hajj Experience",
    agency: "Al-Safar Travels",
    verified: true,
    city: "Delhi, NCR",
    duration: "21 Days",
    dates: "5 Jun – 26 Jun 2026",
    type: "Regular Hajj",
    hotelStars: 5,
    hotelDistance: "100m from Haram",
    amenities: ["VIP Tent at Mina", "Meals Included", "Visa Processing", "Medical Kit", "Laundry Service"],
    roomType: "Triple (3 Beds)",
    price: 275000,
    originalPrice: 310000,
    discount: 11,
    rating: 4.8,
    reviews: 214,
    totalSeats: 60,
    available: 18,
    airline: "Etihad Airways",
    flightClass: "Business",
    views: 2341,
    images: HOTEL_IMAGES.slice(10, 15),
  },
  {
    id: 4,
    name: "Economy Umrah Special",
    agency: "Noor Travels India",
    verified: false,
    city: "Hyderabad, Telangana",
    duration: "10 Days",
    dates: "15 Mar – 25 Mar 2026",
    type: "Economy",
    hotelStars: 3,
    hotelDistance: "500m from Haram",
    amenities: ["Visa Processing", "Airport Transfer", "Basic Meals"],
    roomType: "Sharing (5+ Beds)",
    price: 55000,
    originalPrice: 62000,
    discount: 11,
    rating: 3.9,
    reviews: 42,
    totalSeats: 50,
    available: 45,
    airline: "Air India",
    flightClass: "Economy",
    views: 534,
    images: HOTEL_IMAGES.slice(15),
  },
  {
    id: 5,
    name: "Family Umrah Deluxe",
    agency: "Al-Safar Travels",
    verified: true,
    city: "Bangalore, Karnataka",
    duration: "14 Days",
    dates: "20 May – 3 Jun 2026",
    type: "Private Package",
    hotelStars: 5,
    hotelDistance: "120m from Haram",
    amenities: ["Family Suites", "Kids Program", "Meals Included", "Private Transport", "Visa Processing"],
    roomType: "Double (2 Beds)",
    price: 185000,
    originalPrice: 200000,
    discount: 8,
    rating: 4.7,
    reviews: 156,
    totalSeats: 30,
    available: 12,
    airline: "Qatar Airways",
    flightClass: "Business",
    views: 1890,
    images: HOTEL_IMAGES.slice(0, 5),
  },
  {
    id: 6,
    name: "Budget Hajj Standard",
    agency: "Crescent Journeys",
    verified: true,
    city: "Chennai, Tamil Nadu",
    duration: "25 Days",
    dates: "1 Jun – 26 Jun 2026",
    type: "Regular Hajj",
    hotelStars: 3,
    hotelDistance: "400m from Haram",
    amenities: ["Visa Processing", "Shared Transport", "Basic Meals", "Guide"],
    roomType: "Sharing (5+ Beds)",
    price: 195000,
    originalPrice: 220000,
    discount: 11,
    rating: 4.1,
    reviews: 67,
    totalSeats: 80,
    available: 55,
    airline: "IndiGo",
    flightClass: "Economy",
    views: 712,
    images: HOTEL_IMAGES.slice(5, 10),
  },
  {
    id: 7,
    name: "Platinum Hajj VIP",
    agency: "Al-Safar Travels",
    verified: true,
    city: "Mumbai, Maharashtra",
    duration: "30 Days",
    dates: "28 May – 27 Jun 2026",
    type: "Regular Hajj",
    hotelStars: 5,
    hotelDistance: "50m from Haram",
    amenities: ["VIP Tent at Mina", "Private Transport", "Gourmet Meals", "Concierge", "Laundry"],
    roomType: "Double (2 Beds)",
    price: 450000,
    originalPrice: 495000,
    discount: 9,
    rating: 4.9,
    reviews: 312,
    totalSeats: 20,
    available: 5,
    airline: "Qatar Airways",
    flightClass: "Business",
    views: 3102,
    images: HOTEL_IMAGES.slice(10, 15),
  },
  {
    id: 8,
    name: "Student Umrah Special",
    agency: "Noor Travels India",
    verified: false,
    city: "Lucknow, UP",
    duration: "7 Days",
    dates: "1 May – 8 May 2026",
    type: "Economy",
    hotelStars: 3,
    hotelDistance: "600m from Haram",
    amenities: ["Visa Processing", "Shared Transport", "Basic Meals"],
    roomType: "Sharing (5+ Beds)",
    price: 42000,
    originalPrice: 48000,
    discount: 13,
    rating: 3.7,
    reviews: 29,
    totalSeats: 60,
    available: 52,
    airline: "Air India",
    flightClass: "Economy",
    views: 389,
    images: HOTEL_IMAGES.slice(15),
  },
  {
    id: 9,
    name: "Senior Citizen Umrah",
    agency: "Crescent Journeys",
    verified: true,
    city: "Kolkata, West Bengal",
    duration: "14 Days",
    dates: "12 Apr – 26 Apr 2026",
    type: "Private Package",
    hotelStars: 4,
    hotelDistance: "200m from Haram",
    amenities: ["Wheelchair Access", "Doctor On Call", "Meals Included", "Elevator Access", "Medical Kit"],
    roomType: "Double (2 Beds)",
    price: 145000,
    originalPrice: 160000,
    discount: 9,
    rating: 4.5,
    reviews: 98,
    totalSeats: 25,
    available: 14,
    airline: "Emirates",
    flightClass: "Economy",
    views: 1567,
    images: HOTEL_IMAGES.slice(0, 5),
  },
  {
    id: 10,
    name: "Group Hajj Saver",
    agency: "ABU Hajj & Umrah Tour Operator",
    verified: true,
    city: "Delhi, NCR",
    duration: "25 Days",
    dates: "3 Jun – 28 Jun 2026",
    type: "Regular Hajj",
    hotelStars: 3,
    hotelDistance: "450m from Haram",
    amenities: ["Visa Processing", "Group Transport", "Basic Meals", "Guide"],
    roomType: "Sharing (5+ Beds)",
    price: 175000,
    originalPrice: 195000,
    discount: 10,
    rating: 4.0,
    reviews: 53,
    totalSeats: 100,
    available: 72,
    airline: "Saudia",
    flightClass: "Economy",
    views: 945,
    images: HOTEL_IMAGES.slice(5, 10),
  },
  {
    id: 11,
    name: "Luxury Umrah Retreat",
    agency: "Al-Safar Travels",
    verified: true,
    city: "Bangalore, Karnataka",
    duration: "10 Days",
    dates: "20 Mar – 30 Mar 2026",
    type: "Private Package",
    hotelStars: 5,
    hotelDistance: "80m from Haram",
    amenities: ["Butler Service", "Spa Access", "Gourmet Meals", "Private Transport", "Concierge"],
    roomType: "Double (2 Beds)",
    price: 320000,
    originalPrice: 350000,
    discount: 9,
    rating: 4.9,
    reviews: 187,
    totalSeats: 15,
    available: 3,
    airline: "Etihad Airways",
    flightClass: "Business",
    views: 2780,
    images: HOTEL_IMAGES.slice(10, 15),
  },
  {
    id: 12,
    name: "Ramadan Umrah Package",
    agency: "Crescent Journeys",
    verified: true,
    city: "Hyderabad, Telangana",
    duration: "15 Days",
    dates: "1 Mar – 16 Mar 2026",
    type: "Private Package",
    hotelStars: 4,
    hotelDistance: "300m from Haram",
    amenities: ["Iftar Meals", "Visa Processing", "Airport Transfer", "Quran Classes"],
    roomType: "Triple (3 Beds)",
    price: 125000,
    originalPrice: 140000,
    discount: 11,
    rating: 4.4,
    reviews: 76,
    totalSeats: 40,
    available: 22,
    airline: "Emirates",
    flightClass: "Economy",
    views: 1120,
    images: HOTEL_IMAGES.slice(15),
  },
];

// ─── PACKAGE CARD ───
function PackageCard({ pkg, wishlisted, onWishlist, compared, onCompare, onView }) {
  return (
    <div className="package-card">
      <ImageCarousel
        images={pkg.images}
        wishlisted={wishlisted}
        onWishlist={onWishlist}
        rating={pkg.rating}
        reviews={pkg.reviews}
      />

      <div className="card-content">
        <div className="card-header">
          <div>
            <h3 className="pkg-name">{pkg.name}</h3>
            <div className="agency-row">
              <a href="#" className="agency-link">{pkg.agency}</a>
              {pkg.verified && <Icons.Verified size={14} />}
            </div>
          </div>

          {(() => {
            const pct = pkg.available / pkg.totalSeats;
            const fillColor = "#15B79E";
            const w = 145;
            const h = 38;
            const r = h / 2;
            const stroke = 3.75;
            const perim = 2 * (w - h) + 2 * Math.PI * r;
            const filled = perim * pct;

            return (
              <div
                className="seats-oval"
                style={{ '--seats-pct': `${Math.round(pct * 100)}%` } as React.CSSProperties}
              >
                <svg viewBox={`0 0 ${w} ${h}`} fill="none" className="seats-oval-svg">
                  <rect
                    x={stroke / 2}
                    y={stroke / 2}
                    width={w - stroke}
                    height={h - stroke}
                    rx={r - stroke / 2}
                    ry={r - stroke / 2}
                    stroke="#EAECF0"
                    strokeWidth={stroke}
                  />
                  <rect
                    x={stroke / 2}
                    y={stroke / 2}
                    width={w - stroke}
                    height={h - stroke}
                    rx={r - stroke / 2}
                    ry={r - stroke / 2}
                    stroke={fillColor}
                    strokeWidth={stroke}
                    strokeDasharray={`${filled} ${perim - filled}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dasharray 0.4s ease" }}
                  />
                </svg>
                <span className="seats-oval-text">
                  <Icons.Users size={13} />{" "}
                  <strong>{pkg.available}/{pkg.totalSeats}</strong>{" "}
                  <span className="seats-oval-label">Available</span>
                </span>
              </div>
            );
          })()}
        </div>

        <div className="meta-row">
          <span className="meta-item meta-item-loc">
            <span className="meta-icon-sq"><Icons.MapPin size={16} /></span>
            <span className="loc-stack">
              <span className="loc-city">{pkg.city.split(",")[0].trim()}</span>
              <span className="loc-state">{pkg.city.split(",")[1]?.trim()}</span>
            </span>
          </span>
          <span className="meta-item meta-item-dt">
            <span className="meta-icon-sq"><Icons.Clock size={16} /></span>
            <span className="dt-stack">
              <span className="dt-duration">{pkg.duration}</span>
              <span className="dt-dates">{pkg.dates}</span>
            </span>
          </span>
        </div>

        <div className="hf-row">
          <div className="hf-hotel">
            <div className="hf-line">
              <span className="meta-icon-sq"><Icons.Hotel size={16} /></span>
              <span className="hf-stack">
                <span className="hf-name">{pkg.hotelStars}-Star Hotel</span>
                <span className="hf-sub">{pkg.hotelDistance}</span>
              </span>
            </div>
          </div>
          <div className="hf-flight">
            <div className="hf-line hf-line-flight">
              <span className="hf-stack hf-stack-right">
                <span className="hf-name">{pkg.airline}</span>
                <span className={`class-badge ${pkg.flightClass === "Business" ? "business" : ""}`}>
                  {pkg.flightClass}
                </span>
              </span>
              <span className="meta-icon-sq"><Icons.Plane size={16} /></span>
            </div>
          </div>
        </div>

        <AmenityChips amenities={pkg.amenities} />

        <div className="card-footer">
          <div className="price-section">
            <div className="price-left-info">
              <div className="room-tag">
                <Icons.Bed size={14} /> {pkg.roomType}
              </div>
              <div className="views-count">
                <Icons.Eye size={14} /> {pkg.views.toLocaleString("en-IN")} views
              </div>
            </div>
            <div className="price-right-info">
              <div className="price-row">
                <span className="price-was">
                  {pkg.discount > 0 && (
                    <span className="discount-badge">{pkg.discount}% off</span>
                  )}
                  <span className="original-price">{formatPrice(pkg.originalPrice)}</span>
                </span>
                <span className="price-now">
                  <span className="current-price">{formatPrice(pkg.price)}</span>
                  <span className="price-sub">per person · all inclusive</span>
                </span>
              </div>
            </div>
          </div>

          <div className="card-actions">
            <div className="action-buttons">
              <label className="compare-check" onClick={(e) => e.stopPropagation()}>
                <input type="checkbox" checked={compared} onChange={onCompare} />
                <span className="check-box"><Icons.Check size={10} /></span>
                Compare
              </label>
              <button className="btn-view-details" onClick={onView}>
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FILTER SECTION COMPONENT ───
function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="filter-section">
      <button className="filter-section-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <span style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
          <Icons.ChevronDown size={16} />
        </span>
      </button>
      {open && <div className="filter-section-body">{children}</div>}
    </div>
  );
}

// ─── MAIN APP ───
export default function HujmeSearch() {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState(new Set());
  const [compareSet, setCompareSet] = useState(new Set());
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState(new Set());
  const [selectedDurations, setSelectedDurations] = useState(new Set());
  const [priceRange, setPriceRange] = useState([50000, 500000]);
  const [selectedStars, setSelectedStars] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(6);
  const sortRef = useRef(null);
  const [qfState, setQfState] = useState("");
  const [qfCity, setQfCity] = useState("");
  const [qfType, setQfType] = useState("");
  const [qfMonth, setQfMonth] = useState("");
  const [qfSortBy, setQfSortBy] = useState("rating");
  const [qfSortOrder, setQfSortOrder] = useState("high_low");
  const [qfStuck, setQfStuck] = useState(false);
  const [qfMobileOpen, setQfMobileOpen] = useState(false);
  const qfRef = useRef(null);

  useClickOutside(sortRef, () => setSortOpen(false), sortOpen);

  const { data: apiPackages } = useQuery({
    queryKey: ["packages-search"],
    queryFn: () => searchPackages(),
  });

  const allPackages = apiPackages
    ? apiPackages.map((pkg, i: number) => {
        const p = pkg as Package & { ratingAverage?: number; agentName?: string; cityName?: string; percentageOff?: string };
        return {
          id: p.packageId,
          name: p.packageName,
          agency: p.agentName ?? "Verified Agency",
          verified: true,
          city: p.cityName ?? "",
          duration: `${p.duration} Days`,
          dates: `${p.departureDate} – ${p.arrivalDate}`,
          type: p.travelType || p.packageType,
          hotelStars: 5,
          hotelDistance: "150m from Haram",
          amenities: [],
          roomType: p.roomType,
          price: p.price,
          originalPrice: p.originalPrice,
          discount: p.originalPrice > p.price ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0,
          rating: p.ratingAverage ?? p.rating ?? 0,
          reviews: p.reviewCount ?? 0,
          totalSeats: p.totalSeats,
          available: p.availableSeats ?? p.totalSeats,
          airline: "Airline",
          flightClass: "Economy",
          views: p.viewCount ?? 0,
          images: HOTEL_IMAGES.slice((i * 5) % HOTEL_IMAGES.length, ((i * 5) % HOTEL_IMAGES.length) + 5),
        };
      })
    : FALLBACK_PACKAGES;

  useEffect(() => {
    const el = qfRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setQfStuck(!e.isIntersecting),
      { threshold: 1, rootMargin: "-65px 0px 0px 0px" }
    );
    // observe sentinel
    const sentinel = el.previousElementSibling;
    if (sentinel) obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const toggleCompare = (id) => {
    setCompareSet((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else if (n.size < 3) n.add(id);
      return n;
    });
  };

  const toggleType = (t) => {
    setSelectedTypes((prev) => {
      const n = new Set(prev);
      if (n.has(t)) n.delete(t);
      else n.add(t);
      return n;
    });
  };

  const toggleDuration = (d) => {
    setSelectedDurations((prev) => {
      const n = new Set(prev);
      if (n.has(d)) n.delete(d);
      else n.add(d);
      return n;
    });
  };

  const toggleStar = (s) => {
    setSelectedStars((prev) => {
      const n = new Set(prev);
      if (n.has(s)) n.delete(s);
      else n.add(s);
      return n;
    });
  };

  const sortOptions = [
    { value: "recommended", label: "Recommended" },
    { value: "price_low", label: "Price: Low to High" },
    { value: "price_high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "date", label: "Departure Date" },
  ];

  // Pagination
  const totalPackages = allPackages.length;
  const totalPages = Math.ceil(totalPackages / perPage);
  const startIdx = (currentPage - 1) * perPage;
  const paginatedPackages = allPackages.slice(startIdx, startIdx + perPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePerPageChange = (val) => {
    setPerPage(val);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedTypes(new Set());
    setSelectedDurations(new Set());
    setSelectedStars(new Set());
    setPriceRange([50000, 500000]);
  };

  const filterPanel = (
    <div className="filter-panel-inner">
      <div className="filter-panel-header">
        <h2><Icons.Filter size={18} /> Filters</h2>
        <button className="clear-all-btn" onClick={clearAllFilters}>
          Clear All
        </button>
      </div>

      <FilterSection title="Travel Type">
        <div className="chip-group">
          {["Regular Hajj", "Private Package", "Economy"].map((t) => (
            <button
              key={t}
              className={`filter-chip ${selectedTypes.has(t) ? "active" : ""}`}
              onClick={() => toggleType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Duration">
        <div className="chip-group">
          {["7 Days", "10 Days", "14 Days", "15 Days", "21 Days", "25+ Days"].map((d) => (
            <button
              key={d}
              className={`filter-chip ${selectedDurations.has(d) ? "active" : ""}`}
              onClick={() => toggleDuration(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="price-range-display">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
        <input
          type="range"
          min="50000"
          max="500000"
          step="5000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
          className="range-slider"
        />
      </FilterSection>

      <FilterSection title="Hotel Star Rating">
        <div className="chip-group">
          {[3, 4, 5].map((s) => (
            <button
              key={s}
              className={`filter-chip star-chip ${selectedStars.has(s) ? "active" : ""}`}
              onClick={() => toggleStar(s)}
            >
              {s} <Icons.Star size={12} filled />
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Amenities" defaultOpen={false}>
        <div className="chip-group">
          {["Visa Processing", "Meals Included", "Flight Included", "Airport Transfer", "Medical Kit", "Laundry"].map((a) => (
            <button key={a} className="filter-chip">{a}</button>
          ))}
        </div>
      </FilterSection>

      <button className="apply-filters-btn" onClick={() => setFiltersOpen(false)}>
        Apply Filters
      </button>
    </div>
  );

  return (
    <>
      {/* NAV */}
      <Navbar />

      {/* BACK */}
      <div className={`back-row ${qfStuck ? "back-row-hidden" : ""}`}>
        <button className="back-btn" onClick={() => navigate("/")}>
          <Icons.ArrowLeft size={18} /> Back to Home
        </button>
      </div>

      {/* SENTINEL for IntersectionObserver */}
      <div className="qf-sentinel" />

      {/* STICKY QUICK FILTER + SORT BAR */}
      <div className={`qf-bar ${qfStuck ? "qf-stuck" : ""}`} ref={qfRef}>
        <div className="qf-inner">
          <div className="qf-filters">
            <Select
              className="qf-csel"
              value={qfState}
              onChange={setQfState}
              placeholder="State"
              options={[
                { value: "", label: "State" },
                { value: "maharashtra", label: "Maharashtra" },
                { value: "delhi", label: "Delhi" },
                { value: "karnataka", label: "Karnataka" },
                { value: "telangana", label: "Telangana" },
                { value: "tamil_nadu", label: "Tamil Nadu" },
              ]}
            />
            <Select
              className="qf-csel"
              value={qfCity}
              onChange={setQfCity}
              placeholder="City"
              options={[
                { value: "", label: "City" },
                { value: "mumbai", label: "Mumbai" },
                { value: "delhi", label: "Delhi" },
                { value: "bangalore", label: "Bangalore" },
                { value: "hyderabad", label: "Hyderabad" },
                { value: "chennai", label: "Chennai" },
              ]}
            />
            <Select
              className="qf-csel"
              value={qfMonth}
              onChange={setQfMonth}
              placeholder="Month"
              icon={<Icons.Calendar size={16} />}
              options={[
                { value: "", label: "Month" },
                { value: "apr", label: "April 2026" },
                { value: "may", label: "May 2026" },
                { value: "jun", label: "June 2026" },
                { value: "jul", label: "July 2026" },
                { value: "aug", label: "August 2026" },
              ]}
            />
            <Select
              className="qf-csel"
              value={qfType}
              onChange={setQfType}
              placeholder="Travel Type"
              options={[
                { value: "", label: "Travel Type" },
                { value: "hajj", label: "Hajj" },
                { value: "umrah", label: "Umrah" },
                { value: "visa", label: "Visa" },
              ]}
            />
            <button className="qf-search-btn" aria-label="Search">
              <Icons.Search size={16} />
            </button>
          </div>
          <div className="qf-sort">
            <span className="qf-sort-label">SORT &<br/>ORDER</span>
            <Icons.SortUpDown size={18} className="qf-sort-icon" />
            <Select
              className="qf-csel"
              value={qfSortBy}
              onChange={setQfSortBy}
              options={[
                { value: "rating", label: "Customer Rating" },
                { value: "price", label: "Price" },
                { value: "duration", label: "Duration" },
                { value: "departure", label: "Departure Date" },
              ]}
            />
            <Select
              className="qf-csel"
              value={qfSortOrder}
              onChange={setQfSortOrder}
              options={[
                { value: "high_low", label: "High to Low" },
                { value: "low_high", label: "Low to High" },
              ]}
            />
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="page-container">
        {/* FILTER PANEL - DESKTOP */}
        <aside className="filter-panel">{filterPanel}</aside>

        {/* FILTER OVERLAY - MOBILE */}
        <div className={`filter-overlay ${filtersOpen ? "open" : ""}`}>
          <div className="filter-overlay-bg" onClick={() => setFiltersOpen(false)} />
          <div className="filter-overlay-panel">
            <button className="filter-overlay-close" onClick={() => setFiltersOpen(false)}>
              <Icons.X size={24} />
            </button>
            {filterPanel}
          </div>
        </div>

        {/* RESULTS */}
        <main className="results-area">
          <div className="sort-bar">
            <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
              <button className="mobile-filter-btn" onClick={() => setFiltersOpen(true)}>
                <Icons.Filter size={16} /> Filters
              </button>
              <span className="results-count">
                Showing{" "}
                <strong>{startIdx + 1}–{Math.min(startIdx + perPage, totalPackages)}</strong>{" "}
                of <strong>{totalPackages}</strong> packages
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div className="per-page-wrapper">
                <span className="per-page-label">Show:</span>
                {[3, 6, 12].map((n) => (
                  <button
                    key={n}
                    className={`per-page-btn ${perPage === n ? "active" : ""}`}
                    onClick={() => handlePerPageChange(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <div className="sort-wrapper" ref={sortRef}>
                <button
                  className="sort-btn"
                  onClick={() => setSortOpen(!sortOpen)}
                >
                  <Icons.SortAsc size={14} />
                  {sortOptions.find((o) => o.value === sortBy)?.label}
                  <Icons.ChevronDown size={14} />
                </button>
                {sortOpen && (
                  <div className="sort-dropdown">
                    {sortOptions.map((o) => (
                      <button
                        key={o.value}
                        className={`sort-option ${sortBy === o.value ? "active" : ""}`}
                        onClick={() => {
                          setSortBy(o.value);
                          setSortOpen(false);
                        }}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="package-list">
            {paginatedPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                wishlisted={wishlist.has(pkg.id)}
                onWishlist={() => toggleWishlist(pkg.id)}
                compared={compareSet.has(pkg.id)}
                onCompare={() => toggleCompare(pkg.id)}
                onView={() => navigate(`/package/${pkg.id}`)}
              />
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn nav-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <Icons.ChevronLeft size={16} /> Prev
              </button>
              <div className="page-numbers">
                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    className={`page-btn ${currentPage === num ? "active" : ""}`}
                    onClick={() => setCurrentPage(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <button
                className="page-btn nav-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next <Icons.ChevronRight size={16} />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* MOBILE FILTER FAB */}
      <button className="qf-fab" onClick={() => setQfMobileOpen(true)}>
        <Icons.Filter size={16} /> Filter & Sort
      </button>

      {/* MOBILE FILTER MODAL */}
      <div className={`qf-modal-overlay ${qfMobileOpen ? "open" : ""}`}>
        <div className="qf-modal">
          <div className="qf-modal-header">
            <span className="qf-modal-title">Filter & Sort</span>
            <button className="qf-modal-close" onClick={() => setQfMobileOpen(false)}>
              <Icons.X size={18} />
            </button>
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">State</div>
            <Select
              className="qf-modal-csel"
              value={qfState}
              onChange={setQfState}
              placeholder="All States"
              options={[
                { value: "", label: "All States" },
                { value: "maharashtra", label: "Maharashtra" },
                { value: "delhi", label: "Delhi" },
                { value: "karnataka", label: "Karnataka" },
                { value: "telangana", label: "Telangana" },
                { value: "tamil_nadu", label: "Tamil Nadu" },
              ]}
            />
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">City</div>
            <Select
              className="qf-modal-csel"
              value={qfCity}
              onChange={setQfCity}
              placeholder="All Cities"
              options={[
                { value: "", label: "All Cities" },
                { value: "mumbai", label: "Mumbai" },
                { value: "delhi", label: "Delhi" },
                { value: "bangalore", label: "Bangalore" },
                { value: "hyderabad", label: "Hyderabad" },
                { value: "chennai", label: "Chennai" },
              ]}
            />
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">Month</div>
            <Select
              className="qf-modal-csel"
              value={qfMonth}
              onChange={setQfMonth}
              placeholder="All Months"
              icon={<Icons.Calendar size={16} />}
              options={[
                { value: "", label: "All Months" },
                { value: "apr", label: "April 2026" },
                { value: "may", label: "May 2026" },
                { value: "jun", label: "June 2026" },
                { value: "jul", label: "July 2026" },
                { value: "aug", label: "August 2026" },
              ]}
            />
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">Travel Type</div>
            <Select
              className="qf-modal-csel"
              value={qfType}
              onChange={setQfType}
              placeholder="All Types"
              options={[
                { value: "", label: "All Types" },
                { value: "hajj", label: "Hajj" },
                { value: "umrah", label: "Umrah" },
                { value: "visa", label: "Visa" },
              ]}
            />
          </div>

          <div className="qf-modal-divider" />

          <div className="qf-modal-group">
            <div className="qf-modal-label">Duration</div>
            <div className="chip-group">
              {["7 Days", "10 Days", "14 Days", "15 Days", "21 Days", "25+ Days"].map((d) => (
                <button
                  key={d}
                  className={`filter-chip ${selectedDurations.has(d) ? "active" : ""}`}
                  onClick={() => toggleDuration(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">Price Range</div>
            <div className="price-range-display">
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>
            <input
              type="range"
              min="50000"
              max="500000"
              step="5000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="range-slider"
            />
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">Hotel Star Rating</div>
            <div className="chip-group">
              {[3, 4, 5].map((s) => (
                <button
                  key={s}
                  className={`filter-chip star-chip ${selectedStars.has(s) ? "active" : ""}`}
                  onClick={() => toggleStar(s)}
                >
                  {s} <Icons.Star size={12} />
                </button>
              ))}
            </div>
          </div>

          <div className="qf-modal-group">
            <div className="qf-modal-label">Amenities</div>
            <div className="chip-group">
              {["Visa Processing", "Meals Included", "Flight Included", "Airport Transfer", "Medical Kit", "Laundry"].map((a) => (
                <button key={a} className="filter-chip">{a}</button>
              ))}
            </div>
          </div>

          <div className="qf-modal-divider" />

          <div className="qf-modal-group">
            <div className="qf-modal-label">Sort & Order</div>
            <div className="qf-modal-sort-row">
              <Select
                className="qf-modal-csel"
                value={qfSortBy}
                onChange={setQfSortBy}
                options={[
                  { value: "rating", label: "Customer Rating" },
                  { value: "price", label: "Price" },
                  { value: "duration", label: "Duration" },
                  { value: "departure", label: "Departure Date" },
                ]}
              />
              <Select
                className="qf-modal-csel"
                value={qfSortOrder}
                onChange={setQfSortOrder}
                options={[
                  { value: "high_low", label: "High to Low" },
                  { value: "low_high", label: "Low to High" },
                ]}
              />
            </div>
          </div>

          <button className="qf-modal-apply" onClick={() => setQfMobileOpen(false)}>
            Apply Filters
          </button>
        </div>
      </div>

      {/* COMPARE BAR */}
      <div className={`compare-bar ${compareSet.size >= 2 ? "visible" : ""}`}>
        <div className="compare-bar-inner">
          <div className="compare-items">
            {[...compareSet].map((id: number) => {
              const pkg = allPackages.find((p) => p.id === id);
              return pkg ? (
                <div key={id} className="compare-item">
                  <img src={pkg.images[0]} alt={pkg.name} className="compare-item-img" />
                  <span className="compare-item-name">{pkg.name}</span>
                  <button
                    className="compare-item-remove"
                    onClick={() => toggleCompare(id)}
                  >
                    <Icons.X size={16} />
                  </button>
                </div>
              ) : null;
            })}
          </div>
          <button className="btn-compare" onClick={() => navigate(`/compare?ids=${[...compareSet].join(",")}`)}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Icons.BarChart size={16} /> Compare ({compareSet.size})
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
