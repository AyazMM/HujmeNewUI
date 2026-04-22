import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Icons as I } from "../lib/icons";
import { formatPrice, makeImg } from "../lib/utils";
import { HOTEL_IMAGES } from "../data/images";
import Navbar from "../components/layout/navbar";
import StarRating from "../components/ui/StarRating";
import Lightbox from "../components/ui/Lightbox";
import {
  getPackage,
  getPackageHotels,
  getPackageAirlines,
  getPackageFacilities,
} from "../services/package.service";
import { getReviewsByAgent } from "../services/review.service";
import "../styles/package-detail.css";

const GALLERY = HOTEL_IMAGES.slice(0, 8);

// ─── FALLBACK PACKAGE DATA ───
const FALLBACK_PKG = {
  name: "Premium Umrah",
  agency: "ABU Hajj & Umrah Tour Operator",
  verified: true,
  city: "Mumbai, Maharashtra",
  duration: "15 Days",
  dates: "10 Apr 2026 – 25 Apr 2026",
  type: "Regular Hajj",
  rating: 4.6,
  reviews: 128,
  price: 90000,
  originalPrice: 95000,
  discount: 5,
  minBooking: 2000,
  totalSeats: 40,
  bookedSeats: 8,
  description:
    "Experience the spiritual journey of a lifetime with our Premium Umrah package. This carefully curated 15-day program includes stays at two of the finest hotels in Makkah and Madinah, both within walking distance of the Haram. Enjoy seamless travel with direct flights, dedicated ground transport, and a team of experienced guides to support your ibadah throughout the journey.",
  inclusions: [
    "Return Flights (Economy)",
    "5-Star Hotels in Makkah & Madinah",
    "Visa Processing & Fees",
    "Airport Transfers",
    "Daily Breakfast & Dinner",
    "Zamzam Water (5L per person)",
    "Travel Insurance",
    "24/7 Tour Guide Support",
    "Ziyarah Tours in Both Cities",
    "Laundry Service (Twice)",
  ],
  exclusions: [
    "Personal Shopping Expenses",
    "Lunch Meals",
    "Tips & Gratuities",
    "Extra Baggage Charges",
    "Phone/SIM Card",
  ],
  hotels: [
    {
      name: "Pullman Zamzam Makkah",
      stars: 5,
      distance: "150m from Haram",
      address: "Abraj Al Bait Complex, King Abdul Aziz Gate, Makkah, Saudi Arabia",
      checkIn: "April 10, 2026 at 08:30",
      checkOut: "April 17, 2026 at 06:30",
      stay: 7,
      amenities: ["Free WiFi", "Room Service", "Fitness Center", "Restaurant", "Concierge"],
      images: [makeImg(200, "Pullman Zamzam — Exterior"), makeImg(210, "Deluxe Room")],
      lat: 21.4189,
      lng: 39.8262,
    },
    {
      name: "Leader Al Muna Kareem Hotel",
      stars: 4,
      distance: "250m from Haram",
      address: "Central Area, 200m from Masjid Nabawi, Medina, Saudi Arabia",
      checkIn: "April 17, 2026 at 08:30",
      checkOut: "April 24, 2026 at 06:30",
      stay: 7,
      amenities: ["Free WiFi", "Restaurant", "Shuttle Service", "24hr Front Desk", "Laundry"],
      images: [makeImg(160, "Al Muna Kareem — Exterior"), makeImg(170, "Standard Room")],
      lat: 24.4672,
      lng: 39.6112,
    },
  ],
  flights: [
    {
      label: "Outbound",
      number: "SAR101",
      airline: "Saudia",
      class: "Economy",
      stops: [
        {
          type: "departure",
          city: "Mumbai, India",
          airport: "Chhatrapati Shivaji Maharaj International Airport",
          date: "April 10, 2026",
          time: "10:00",
        },
        {
          type: "layover",
          city: "Dubai, UAE",
          airport: "Dubai International Airport",
          duration: "1h 30m",
          layoverType: "short",
        },
        {
          type: "arrival",
          city: "Jeddah, Saudi Arabia",
          airport: "King Abdulaziz International Airport",
          date: "April 10, 2026",
          time: "16:30",
        },
      ],
    },
    {
      label: "Return",
      number: "SAR102",
      airline: "Saudia",
      class: "Economy",
      stops: [
        {
          type: "departure",
          city: "Jeddah, Saudi Arabia",
          airport: "King Abdulaziz International Airport",
          date: "April 25, 2026",
          time: "00:00",
        },
        {
          type: "arrival",
          city: "Mumbai, India",
          airport: "Chhatrapati Shivaji Maharaj International Airport",
          date: "April 25, 2026",
          time: "06:30",
        },
      ],
    },
  ],
  facilities: [
    { name: "Zamzam Bottle Distribution", desc: "Distribution of bottled Zamzam for return journey.", featured: true, icon: "Drop" },
    { name: "Currency Exchange", desc: "Foreign exchange services for pilgrims.", featured: true, icon: "Currency" },
    { name: "Doctor On Call", desc: "Immediate doctor availability for emergencies.", featured: true, icon: "Stethoscope" },
    { name: "Travel Insurance", desc: "Comprehensive coverage for travelers.", featured: true, icon: "Shield" },
    { name: "Electronic Luggage Tags", desc: "RFID tags to track pilgrim luggage.", featured: false, icon: "Suitcase" },
    { name: "Elevator Access", desc: "Lifts and ramps for easy accessibility.", featured: false, icon: "Elevator" },
    { name: "Ihram Kits", desc: "Provision of Ihram clothing sets and essentials.", featured: false, icon: "TShirt" },
    { name: "Insurance Claim Helpdesk", desc: "Support desk for insurance claims.", featured: false, icon: "Headset" },
    { name: "Housekeeping", desc: "Daily room cleaning and maintenance.", featured: false, icon: "Broom" },
    { name: "Medical Assistance", desc: "24x7 on-site medical team and first aid.", featured: false, icon: "FirstAid" },
    { name: "Vegetarian Meals", desc: "Dedicated vegetarian and vegan meal plans.", featured: false, icon: "CookingPot" },
    { name: "Travel Gift Packs", desc: "Complimentary travel kits with essentials.", featured: false, icon: "Gift" },
    { name: "Visa Assistance", desc: "Guidance and processing for Umrah/Hajj visa.", featured: false, icon: "Passport" },
    { name: "VIP Tent at Mina", desc: "Air-conditioned tent with premium meals.", featured: false, icon: "Tent" },
    { name: "Wheelchair Support", desc: "Wheelchair assistance for elderly pilgrims.", featured: false, icon: "Wheelchair" },
  ],
  reviewsList: [
    {
      name: "Ahmed Khan",
      date: "Mar 2026",
      rating: 5,
      text: "An absolutely wonderful experience. The hotels were top-notch, right next to the Haram. The tour guides were knowledgeable and always helpful. Highly recommended for families.",
    },
    {
      name: "Fatima Shaikh",
      date: "Feb 2026",
      rating: 4,
      text: "Great package overall. Hotels were very comfortable and close to the Haram. Only suggestion would be to improve the meal variety. Otherwise everything was perfectly organized.",
    },
    {
      name: "Mohammed Ali",
      date: "Jan 2026",
      rating: 5,
      text: "This was our third trip with ABU Hajj and they never disappoint. Seamless from start to finish. The Pullman Zamzam is an incredible hotel for the price point.",
    },
    {
      name: "Zainab Patel",
      date: "Dec 2025",
      rating: 4,
      text: "Very well organized trip. The guides were patient and accommodating with our elderly parents. The wheelchair assistance was a huge help.",
    },
  ],
  itinerary: [
    { day: 1, date: "Apr 10", title: "Departure from Mumbai", location: "Mumbai → Jeddah", type: "travel", desc: "Depart from Mumbai CSI Airport at 10:00 AM. Arrive in Jeddah at 12:00 PM local time. Transfer to Makkah hotel.", icon: "plane" },
    { day: 2, date: "Apr 11", title: "Umrah Rituals", location: "Makkah", type: "ibadah", desc: "Perform Umrah rituals: Ihram, Tawaf, Sa'i, and Halq/Taqsir. Guided group Umrah with experienced scholar.", icon: "star" },
    { day: 3, date: "Apr 12", title: "Haram & Ibadah", location: "Makkah", type: "ibadah", desc: "Free day for prayers and ibadah at Masjid al-Haram. Optional Quran study circle after Fajr.", icon: "star" },
    { day: 4, date: "Apr 13", title: "Ziyarah Makkah", location: "Makkah", type: "tour", desc: "Guided tour of Makkah holy sites: Jabal al-Noor, Cave of Hira, Jabal Thawr, Muzdalifah, Arafat, and Mina.", icon: "map" },
    { day: 5, date: "Apr 14", title: "Haram & Ibadah", location: "Makkah", type: "ibadah", desc: "Day for personal ibadah, extra Tawaf, and prayers at the Haram.", icon: "star" },
    { day: 6, date: "Apr 15", title: "Haram & Ibadah", location: "Makkah", type: "ibadah", desc: "Continue prayers at Masjid al-Haram. Evening group dua session.", icon: "star" },
    { day: 7, date: "Apr 16", title: "Shopping & Rest", location: "Makkah", type: "free", desc: "Free day for shopping at local markets, rest, and personal time. Zamzam water collection.", icon: "free" },
    { day: 8, date: "Apr 17", title: "Transfer to Madinah", location: "Makkah → Madinah", type: "travel", desc: "Morning checkout from Pullman Zamzam. AC bus transfer to Madinah (approx. 4.5 hours). Check-in at Leader Al Muna Kareem Hotel.", icon: "bus" },
    { day: 9, date: "Apr 18", title: "Masjid Nabawi", location: "Madinah", type: "ibadah", desc: "Visit Masjid an-Nabawi. Pray in Riyadh ul-Jannah. Visit Rawdah Sharif of Prophet Muhammad ﷺ.", icon: "star" },
    { day: 10, date: "Apr 19", title: "Ziyarah Madinah", location: "Madinah", type: "tour", desc: "Guided tour: Masjid Quba, Masjid Qiblatain, Mount Uhud, Jannat al-Baqi cemetery. Historical briefing.", icon: "map" },
    { day: 11, date: "Apr 20", title: "Ibadah & Prayers", location: "Madinah", type: "ibadah", desc: "Free day for prayers at Masjid Nabawi. Optional visit to date farms and local markets.", icon: "star" },
    { day: 12, date: "Apr 21", title: "Ibadah & Prayers", location: "Madinah", type: "ibadah", desc: "Continue ibadah at Masjid Nabawi. Group Quran recitation after Isha.", icon: "star" },
    { day: 13, date: "Apr 22", title: "Free Day", location: "Madinah", type: "free", desc: "Personal time for shopping, rest, and final prayers. Souvenir shopping at local bazaars.", icon: "free" },
    { day: 14, date: "Apr 23", title: "Farewell Prayers", location: "Madinah", type: "ibadah", desc: "Final prayers at Masjid Nabawi. Farewell Tawaf optional. Pack and prepare for departure.", icon: "star" },
    { day: 15, date: "Apr 25", title: "Return to Mumbai", location: "Jeddah → Mumbai", type: "travel", desc: "Transfer to Jeddah Airport. Depart at midnight, arrive in Mumbai at 04:00 AM. End of journey.", icon: "plane" },
  ],
};

// ─── TABS ───
const TABS = ["Overview", "Hotels", "Flights", "Itinerary", "Facilities", "Reviews", "Policies"];

// ─── ICON LOOKUPS (shared between inline & sidebar itinerary) ───
const ITINERARY_ICONS = {
  plane: <I.Plane size={14} />,
  star: <I.Star size={14} filled />,
  map: <I.MapTrifold size={14} />,
  bus: <I.Bus size={14} />,
  free: <I.Sun size={14} />,
};

// ─── FLIGHT TIMELINE STYLE MAPS ───
const STOP_ICON = {
  departure: <I.Takeoff size={14} />,
  layover: <I.Coffee size={14} />,
  arrival: <I.Landing size={14} />,
};
const STOP_COLOR = {
  departure: "var(--gold)",
  layover: "var(--g400)",
  arrival: "var(--sage)",
};
const STOP_BG = {
  departure: "var(--gold-light)",
  layover: "var(--g100)",
  arrival: "var(--sage-light)",
};
const STOP_LABEL = {
  departure: "Departure",
  layover: "Layover",
  arrival: "Arrival",
};


// ─── MAIN PAGE ───
export default function PackageDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const packageId = Number(id);

  // ─── API QUERIES ───
  const { data: pkgData } = useQuery({
    queryKey: ["package", packageId],
    queryFn: () => getPackage(packageId),
    enabled: !!packageId,
  });

  const { data: hotelsData } = useQuery({
    queryKey: ["package-hotels", packageId],
    queryFn: () => getPackageHotels(packageId),
    enabled: !!packageId,
  });

  const { data: airlinesData } = useQuery({
    queryKey: ["package-airlines", packageId],
    queryFn: () => getPackageAirlines(packageId),
    enabled: !!packageId,
  });

  const { data: facilitiesData } = useQuery({
    queryKey: ["package-facilities", packageId],
    queryFn: () => getPackageFacilities(packageId),
    enabled: !!packageId,
  });

  const { data: reviewsData } = useQuery({
    queryKey: ["package-reviews", pkgData?.agentId],
    queryFn: () => getReviewsByAgent(pkgData!.agentId),
    enabled: !!pkgData?.agentId,
  });

  // ─── BUILD PKG FROM API DATA (fallback to mock) ───
  const PKG = useMemo(() => {
    if (!pkgData) return FALLBACK_PKG;

    const departureStr = pkgData.departureDate
      ? new Date(pkgData.departureDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
      : "";
    const arrivalStr = pkgData.arrivalDate
      ? new Date(pkgData.arrivalDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
      : "";

    const hotels = hotelsData
      ? hotelsData.map((h) => {
          const checkInDate = h.checkInDate ? new Date(h.checkInDate) : null;
          const checkOutDate = h.checkOutDate ? new Date(h.checkOutDate) : null;
          const stayDays =
            checkInDate && checkOutDate
              ? Math.round((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
              : 0;
          return {
            name: h.hotelName ?? `Hotel #${h.hotelId}`,
            stars: h.hotelRating ?? 3,
            distance: h.distance ?? "",
            address: h.address ?? "",
            checkIn: checkInDate
              ? checkInDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
              : "",
            checkOut: checkOutDate
              ? checkOutDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
              : "",
            stay: stayDays,
            amenities: h.amenities ?? [],
            images: [
              makeImg(200, h.hotelName ?? "Hotel"),
              makeImg(210, `${h.roomType ?? "Standard"} Room`),
            ],
            lat: h.latitude ?? 0,
            lng: h.longitude ?? 0,
          };
        })
      : FALLBACK_PKG.hotels;

    const flights = airlinesData
      ? airlinesData.map((a, i) => ({
          label: i === 0 ? "Outbound" : "Return",
          number: a.flightNumber,
          airline: a.airline,
          class: a.flightClass,
          stops: [
            {
              type: "departure" as const,
              city: a.departureCity,
              airport: a.departureAirport ?? "",
              date: a.departureDate
                ? new Date(a.departureDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
                : "",
              time: a.departureTime ?? "",
            },
            {
              type: "arrival" as const,
              city: a.arrivalCity,
              airport: a.arrivalAirport ?? "",
              date: a.arrivalDate
                ? new Date(a.arrivalDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
                : "",
              time: a.arrivalTime ?? "",
            },
          ],
        }))
      : FALLBACK_PKG.flights;

    const facilities = facilitiesData
      ? facilitiesData.map((f) => ({
          name: f.facilityName ?? "Facility",
          desc: f.description ?? "",
          featured: f.featured,
          icon: (f.facilityName ?? "Facility").replace(/\s+/g, ""),
        }))
      : FALLBACK_PKG.facilities;

    const reviewsList = reviewsData
      ? reviewsData.map((r) => ({
          name: r.userName ?? "Anonymous",
          date: r.createdAt
            ? new Date(r.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
            : "",
          rating: r.rating,
          text: r.comment,
        }))
      : FALLBACK_PKG.reviewsList;

    const bookedSeats = pkgData.availableSeats != null
      ? pkgData.totalSeats - pkgData.availableSeats
      : FALLBACK_PKG.bookedSeats;

    return {
      name: pkgData.packageName,
      agency: FALLBACK_PKG.agency,
      verified: FALLBACK_PKG.verified,
      city: FALLBACK_PKG.city,
      duration: pkgData.duration,
      dates: departureStr && arrivalStr ? `${departureStr} – ${arrivalStr}` : FALLBACK_PKG.dates,
      type: pkgData.packageType,
      rating: pkgData.rating ?? FALLBACK_PKG.rating,
      reviews: pkgData.reviewCount ?? FALLBACK_PKG.reviews,
      price: pkgData.price,
      originalPrice: pkgData.originalPrice,
      discount: pkgData.originalPrice
        ? Math.round(((pkgData.originalPrice - pkgData.price) / pkgData.originalPrice) * 100)
        : 0,
      minBooking: pkgData.minBookingAmt,
      totalSeats: pkgData.totalSeats,
      bookedSeats,
      description: pkgData.description,
      inclusions: FALLBACK_PKG.inclusions,
      exclusions: FALLBACK_PKG.exclusions,
      hotels,
      flights,
      facilities,
      reviewsList,
      itinerary: FALLBACK_PKG.itinerary,
    };
  }, [pkgData, hotelsData, airlinesData, facilitiesData, reviewsData]);

  const [activeTab, setActiveTab] = useState("Overview");
  const [showSticky, setShowSticky] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [expandPolicy, setExpandPolicy] = useState(null);
  const [mobGalIdx, setMobGalIdx] = useState(0);
  const mobTouchX = useRef(0);
  const sectionRefs = useRef({});
  const heroRef = useRef(null);

  const registerRef = useCallback(
    (section) => (el) => {
      if (el) sectionRefs.current[section] = el;
    },
    [],
  );

  useEffect(() => {
    const onScroll = () => {
      const heroBottom = heroRef.current?.getBoundingClientRect().bottom || 0;
      setShowSticky(heroBottom < 0);

      let current = "Overview";
      for (const tab of TABS) {
        const el = sectionRefs.current[tab];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = tab;
        }
      }
      setActiveTab(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (tab) => {
    setActiveTab(tab);
    const el = sectionRefs.current[tab];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const ratingBreakdown = useMemo(
    () =>
      [5, 4, 3, 2, 1].map((star) => {
        const count = PKG.reviewsList.filter((r) => r.rating === star).length;
        return {
          star,
          count,
          pct: Math.round((count / PKG.reviewsList.length) * 100),
        };
      }),
    [PKG.reviewsList],
  );

  return (
    <>
      {lightbox !== null && (
        <Lightbox
          images={GALLERY}
          startIdx={lightbox}
          onClose={() => setLightbox(null)}
        />
      )}

      {/* NAV */}
      <Navbar />

      {/* STICKY PRICING */}
      <div className={`sticky-price ${showSticky ? "visible" : ""}`}>
        <div className="sticky-price-inner">
          <span className="sticky-name">{PKG.name}</span>
          <span className="sticky-price-tag">
            {formatPrice(PKG.price)}{" "}
            <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--g500)" }}>
              / person
            </span>
          </span>
          <button
            className="btn-s btn-gold"
            onClick={() => alert("Booking flow coming soon!")}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* STICKY TABS */}
      <div className={`sticky-tabs ${showSticky ? "visible" : ""}`}>
        <div className="sticky-tabs-inner">
          {TABS.map((t) => (
            <button
              key={t}
              className={`tab-btn ${activeTab === t ? "active" : ""}`}
              onClick={() => scrollTo(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* BACK */}
      <div className="back-row">
        <button className="back-btn" onClick={() => navigate("/search")}>
          <I.ArrowLeft size={18} /> Back to Search Results
        </button>
      </div>

      {/* GALLERY */}
      <div className="gallery" ref={heroRef}>

        {/* Desktop bento grid */}
        <div className="gallery-grid">
          <div className="gallery-main" onClick={() => setLightbox(0)}>
            <img src={GALLERY[0]} alt="Main" />
          </div>
          <div className="gallery-right">
            {GALLERY.slice(1, 5).map((img, i) => (
              <div key={i} className="gallery-thumb" onClick={() => setLightbox(i + 1)}>
                <img src={img} alt={`Thumb ${i + 2}`} />
                {i === 3 && (
                  <button
                    className="show-all-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightbox(0);
                    }}
                  >
                    <I.Images size={16} /> Show all {GALLERY.length} photos
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile swipeable carousel */}
        <div
          className="gallery-mobile"
          onTouchStart={(e) => {
            mobTouchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const diff = mobTouchX.current - e.changedTouches[0].clientX;
            if (diff > 40 && mobGalIdx < GALLERY.length - 1) setMobGalIdx((i) => i + 1);
            else if (diff < -40 && mobGalIdx > 0) setMobGalIdx((i) => i - 1);
          }}
        >
          <div
            className="mob-gal-track"
            style={{ transform: `translateX(-${mobGalIdx * 100}%)` }}
          >
            {GALLERY.map((img, i) => (
              <div key={i} className="mob-gal-slide">
                <img src={img} alt={`Photo ${i + 1}`} onClick={() => setLightbox(i)} />
              </div>
            ))}
          </div>
          <div className="mob-gal-dots">
            {GALLERY.map((_, i) => (
              <span
                key={i}
                className={`mob-gal-dot ${i === mobGalIdx ? "active" : ""}`}
                onClick={() => setMobGalIdx(i)}
              />
            ))}
          </div>
          <div className="mob-gal-counter">
            {mobGalIdx + 1} / {GALLERY.length}
          </div>
          <button className="mob-show-all" onClick={() => setLightbox(mobGalIdx)}>
            <I.Images size={14} /> Show all {GALLERY.length} photos
          </button>
        </div>

      </div>

      {/* HEADER */}
      <div className="pkg-header">
        <div className="pkg-header-top">
          <div>
            <h1 className="pkg-title">{PKG.name}</h1>
            <div className="agency-row">
              By <a href="#" className="agency-link">{PKG.agency}</a>
              {PKG.verified && <I.Verified size={16} />}
            </div>
            <div className="meta-line">
              <span className="meta-i"><I.MapPin size={15} /> {PKG.city}</span>
              <span className="meta-i"><I.Clock size={15} /> {PKG.duration}</span>
              <span className="meta-i"><I.Calendar size={15} /> {PKG.dates}</span>
              <span className="meta-sep">|</span>
              <span className="type-badge">{PKG.type}</span>
            </div>
          </div>
          <div className="header-right">
            <div className="rating-big">
              <I.Star size={22} filled />
              <span className="rating-num">{PKG.rating}</span>
              <span className="review-ct">({PKG.reviews} reviews)</span>
            </div>
            <button
              className="book-btn"
              onClick={() => alert("Booking flow coming soon!")}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="content">
        <div className="content-main">

          {/* OVERVIEW */}
          <div className="section" ref={registerRef("Overview")}>
            <h2 className="section-title"><I.Star size={20} filled /> Overview</h2>
            <p className="desc-text">{PKG.description}</p>

            <div className="highlights-grid">
              {[
                { icon: <I.Clock size={18} />, label: "Duration", value: PKG.duration },
                { icon: <I.Plane size={18} />, label: "Flights", value: "Return Included" },
                { icon: <I.Hotel size={18} />, label: "Hotels", value: "5\u2605 & 4\u2605 Hotels" },
                { icon: <I.Hamburger size={18} />, label: "Meals", value: "Breakfast & Dinner" },
                { icon: <I.Shield size={18} />, label: "Insurance", value: "Travel Covered" },
                { icon: <I.Users size={18} />, label: "Min. Booking", value: formatPrice(PKG.minBooking) },
              ].map((h, i) => (
                <div key={i} className="highlight-card">
                  <div className="hl-icon">{h.icon}</div>
                  <div>
                    <div className="hl-label">{h.label}</div>
                    <div className="hl-value">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="seats-bar-wrap">
              <div className="seats-visual">
                <div className="seats-label">Seat Availability</div>
                <div className="seats-track">
                  <div
                    className="seats-fill"
                    style={{ width: `${(PKG.bookedSeats / PKG.totalSeats) * 100}%` }}
                  />
                </div>
              </div>
              <div className="seats-nums">
                <span>
                  <span className="label">Total</span> {PKG.totalSeats}
                </span>
                <span>
                  <span className="label">Booked</span> {PKG.bookedSeats}
                </span>
                <span style={{ color: "var(--sage)", fontWeight: 700 }}>
                  <span className="label">Available</span> {PKG.totalSeats - PKG.bookedSeats}
                </span>
              </div>
            </div>
          </div>

          {/* HOTELS */}
          <div className="section" ref={registerRef("Hotels")}>
            <h2 className="section-title">
              <I.Hotel size={20} /> Hotels ({PKG.hotels.length})
            </h2>
            {PKG.hotels.map((h, i) => (
              <div key={i} className="hotel-card">
                <div className="hotel-card-inner">
                  <div className="hotel-img hotel-map-wrap">
                    <iframe
                      title={`${h.name} location`}
                      src={`https://www.openstreetmap.org/export/embed.html?bbox=${h.lng - 0.015}%2C${h.lat - 0.01}%2C${h.lng + 0.015}%2C${h.lat + 0.01}&layer=mapnik&marker=${h.lat}%2C${h.lng}`}
                      className="hotel-map-frame"
                      loading="lazy"
                    />
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${h.lat},${h.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hotel-map-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <I.MapPin size={12} /> View on Maps
                    </a>
                  </div>

                  <div className="hotel-info">
                    <div className="hotel-name-row">
                      <div className="hotel-name">{h.name}</div>
                      <div className="hotel-stars">
                        <I.Star size={12} filled /> {h.stars} Star
                      </div>
                    </div>

                    <div className="hotel-addr">
                      <span className="hotel-icon"><I.MapPin size={14} /></span> {h.address}
                    </div>
                    <div className="haram-dist">{h.distance}</div>

                    <div className="hotel-dates">
                      <span>
                        <span className="hotel-icon"><I.Calendar size={14} /></span>
                        <span className="hotel-date-text">
                          <span className="hotel-date-label">CHECK-IN</span>
                          {h.checkIn}
                        </span>
                      </span>
                      <span>
                        <span className="hotel-icon"><I.Calendar size={14} /></span>
                        <span className="hotel-date-text">
                          <span className="hotel-date-label">CHECK-OUT</span>
                          {h.checkOut}
                        </span>
                      </span>
                      <span>
                        <span className="hotel-icon"><I.Clock size={14} /></span>
                        <span className="hotel-date-text">
                          <span className="hotel-date-label">DURATION</span>
                          {h.stay} Days Stay
                        </span>
                      </span>
                    </div>

                    <div className="hotel-amenities">
                      {h.amenities.map((a, j) => (
                        <span key={j} className="hotel-amenity-chip">{a}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* FLIGHTS -- TIMELINE VIEW */}
          <div className="section" ref={registerRef("Flights")}>
            <h2 className="section-title"><I.Plane size={20} /> Flight Details</h2>
            {PKG.flights.map((f, fi) => (
              <div key={fi} className="flt-tl-card">
                <div className="flt-tl-header">
                  <div className="flt-tl-label-row">
                    <span
                      className="flt-tl-badge"
                      style={{
                        background: fi === 0 ? "var(--gold-light)" : "var(--sage-light)",
                        color: fi === 0 ? "var(--gold)" : "var(--sage)",
                      }}
                    >
                      {f.label}
                    </span>
                    <span className="flt-tl-flight-num">Flight {f.number}</span>
                  </div>
                  <div className="flt-tl-meta">
                    <span className="flt-tl-airline">
                      <I.Plane size={13} /> {f.airline}
                    </span>
                    <span className={`flt-tl-class ${f.class === "Business" ? "business" : ""}`}>
                      {f.class}
                    </span>
                  </div>
                </div>

                <div className="flt-tl-stops">
                  {f.stops.map((s, si) => (
                    <div key={si} className="flt-tl-item">
                      <div className="flt-tl-line-col">
                        <div
                          className="flt-tl-dot"
                          style={{
                            background: STOP_COLOR[s.type],
                            boxShadow: `0 0 0 3px ${STOP_BG[s.type]}`,
                          }}
                        />
                        {si < f.stops.length - 1 && <div className="flt-tl-connector" />}
                      </div>

                      <div className={`flt-tl-content ${s.type === "layover" ? "flt-tl-layover" : ""}`}>
                        <div className="flt-tl-stop-head">
                          <span
                            className="flt-tl-stop-icon"
                            style={{
                              background: STOP_BG[s.type],
                              color: STOP_COLOR[s.type],
                            }}
                          >
                            {STOP_ICON[s.type]}
                          </span>
                          <span
                            className="flt-tl-stop-label"
                            style={{ color: STOP_COLOR[s.type] }}
                          >
                            {STOP_LABEL[s.type]}
                          </span>
                        </div>

                        {s.type === "layover" ? (
                          <div className="flt-tl-layover-info">
                            <div className="flt-tl-layover-city">{s.city}</div>
                            <div className="flt-tl-layover-airport">{s.airport}</div>
                            <div className="flt-tl-layover-dur">
                              <I.Clock size={12} />
                              <span>{s.duration}</span>
                              <span className={`flt-tl-layover-tag ${s.layoverType}`}>
                                {s.layoverType === "short" ? "Short layover" : "Long layover"}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="flt-tl-stop-info">
                            <div className="flt-tl-city">{s.city}</div>
                            <div className="flt-tl-airport">{s.airport}</div>
                            <div className="flt-tl-time">
                              <I.Calendar size={12} /> {s.date}
                              <span className="flt-tl-sep">·</span>
                              <I.Clock size={12} /> {s.time}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ITINERARY - INLINE (mobile/tablet only) */}
          <div className="section itin-inline-section" ref={registerRef("Itinerary")}>
            <h2 className="section-title"><I.Path size={20} /> Day-by-Day Itinerary</h2>
            <div className="itin-inline-list">
              {PKG.itinerary.map((item, i) => {
                const isFirst = i === 0;
                const isLast = i === PKG.itinerary.length - 1;
                return (
                  <div key={i} className="itin-item">
                    <div className="itin-line-col">
                      <div
                        className={`itin-dot${isFirst ? " itin-dot-start" : ""}${isLast ? " itin-dot-end" : ""}`}
                      />
                      {!isLast && <div className="itin-connector" />}
                    </div>
                    <div className="itin-card">
                      <div className="itin-card-head">
                        <span className="itin-day-badge">Day {item.day}</span>
                        <span className="itin-date">{item.date}</span>
                      </div>
                      <div className="itin-card-title">{item.title}</div>
                      <div className="itin-card-loc">
                        <span className="itin-icon">{ITINERARY_ICONS[item.icon]}</span>
                        {item.location}
                      </div>
                      <div className="itin-card-desc" style={{ WebkitLineClamp: "unset" }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FACILITIES */}
          <div className="section" ref={registerRef("Facilities")}>
            <h2 className="section-title">
              <I.Check size={20} /> Facilities ({PKG.facilities.length})
            </h2>
            <div className="facilities-grid">
              {PKG.facilities.map((f, i) => {
                const FacIcon = I[f.icon] || I.Check;
                return (
                  <div key={i} className="facility-card">
                    <div className={`fac-icon ${f.featured ? "featured" : ""}`}>
                      <FacIcon size={16} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="fac-name">{f.name}</div>
                      <div className="fac-desc">{f.desc}</div>
                    </div>
                    {f.featured && <span className="fac-featured-badge">Featured</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* REVIEWS */}
          <div className="section" ref={registerRef("Reviews")}>
            <h2 className="section-title">
              <I.ChatCircle size={20} /> Reviews ({PKG.reviewsList.length})
            </h2>
            <div className="reviews-summary">
              <div className="reviews-avg">
                <div className="reviews-avg-num">{PKG.rating}</div>
                <StarRating rating={PKG.rating} size={16} />
                <div className="reviews-avg-label">{PKG.reviews} reviews</div>
              </div>
              <div className="reviews-bars">
                {ratingBreakdown.map((r) => (
                  <div key={r.star} className="review-bar-row">
                    <span className="review-bar-label">{r.star}\u2605</span>
                    <div className="review-bar-track">
                      <div className="review-bar-fill" style={{ width: `${r.pct}%` }} />
                    </div>
                    <span className="review-bar-count">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>
            {PKG.reviewsList.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-top">
                  <div>
                    <div className="review-author">{r.name}</div>
                    <StarRating rating={r.rating} size={12} />
                  </div>
                  <span className="review-date">{r.date}</span>
                </div>
                <p className="review-text">{r.text}</p>
              </div>
            ))}
          </div>

          {/* POLICIES */}
          <div className="section" ref={registerRef("Policies")}>
            <h2 className="section-title"><I.Shield size={20} /> Policies</h2>
            <div className="policy-accordion">
              {[
                {
                  title: "Cancellation Policy",
                  body: "Cancellation is allowed up to 30 days before the departure date with a full refund minus processing fees (\u20B92,000). Cancellations between 15-30 days before departure will receive a 50% refund. No refunds are available for cancellations within 15 days of departure. In case of visa rejection, a full refund minus visa processing charges will be provided with valid documentation.",
                },
                {
                  title: "Refund Policy",
                  body: "Refunds are processed within 7-10 business days after the cancellation request is approved. Refunds are credited to the original payment method. Partial refunds for unused services (e.g., meals, tours) are available upon request and are subject to management approval. Group booking cancellations follow the same policy per individual.",
                },
                {
                  title: "Booking Terms & Conditions",
                  body: "A minimum deposit of \u20B92,000 per person is required to secure the booking. The remaining balance must be paid at least 30 days before departure. Valid passport with minimum 6 months validity is mandatory. Travelers are responsible for their own travel documents and vaccinations. The agency reserves the right to change hotel accommodations to equivalent or higher-rated properties if necessary.",
                },
              ].map((p, i) => (
                <div key={i} className="policy-item">
                  <div
                    className="policy-header"
                    onClick={() => setExpandPolicy(expandPolicy === i ? null : i)}
                  >
                    {p.title}
                    <span
                      style={{
                        transform: expandPolicy === i ? "rotate(180deg)" : "rotate(0)",
                        transition: "transform 0.2s",
                      }}
                    >
                      <I.ChevronDown size={16} />
                    </span>
                  </div>
                  {expandPolicy === i && <div className="policy-body">{p.body}</div>}
                </div>
              ))}
            </div>
          </div>

        </div>{/* end content-main */}

        {/* ITINERARY SIDEBAR */}
        <aside className="content-sidebar">
          <div className="itinerary-sticky">
            <div className="itin-header">
              <h3 className="itin-title"><I.Path size={18} /> Day-by-Day Itinerary</h3>
              <span className="itin-days">{PKG.itinerary.length} Days</span>
            </div>
            <div className="itin-timeline">
              {PKG.itinerary.map((item, i) => {
                const isFirst = i === 0;
                const isLast = i === PKG.itinerary.length - 1;
                return (
                  <div key={i} className="itin-item">
                    <div className="itin-line-col">
                      <div
                        className={`itin-dot${isFirst ? " itin-dot-start" : ""}${isLast ? " itin-dot-end" : ""}`}
                      />
                      {!isLast && <div className="itin-connector" />}
                    </div>
                    <div className="itin-card">
                      <div className="itin-card-head">
                        <span className="itin-day-badge">Day {item.day}</span>
                        <span className="itin-date">{item.date}</span>
                      </div>
                      <div className="itin-card-title">{item.title}</div>
                      <div className="itin-card-loc">
                        <span className="itin-icon">{ITINERARY_ICONS[item.icon]}</span>
                        {item.location}
                      </div>
                      <div className="itin-card-desc">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          background: "var(--midnight)",
          color: "rgba(255,255,255,0.6)",
          padding: "40px 24px",
          textAlign: "center",
          fontSize: "13px",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "center",
            gap: "32px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <a style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", cursor: "pointer" }}>About Us</a>
          <a style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", cursor: "pointer" }}>Privacy Policy</a>
          <a style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", cursor: "pointer" }}>Terms & Conditions</a>
          <a style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", cursor: "pointer" }}>Cancellation & Refund</a>
          <a style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", cursor: "pointer" }}>Customer Support</a>
        </div>
        &copy; 2026 Hujme. All rights reserved.
      </footer>
    </>
  );
}
