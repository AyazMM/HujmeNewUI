import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Icons as I } from "../lib/icons";
import { formatPrice } from "../lib/utils";
import { HOTEL_IMAGES, HERO_VIDEOS_DESKTOP, HERO_VIDEOS_MOBILE } from "../data/images";
import { useIsMobile } from "../hooks/useIsMobile";
import { searchPackages } from "../services/package.service";
import type { Package } from "../types/api";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import Select from "../components/ui/Select";
import AnimCounter from "../components/ui/AnimCounter";
import "../styles/home.css";

function HeroVideo() {
  const vidRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const isMob = useIsMobile();

  const vids = isMob ? HERO_VIDEOS_MOBILE : HERO_VIDEOS_DESKTOP;
  const handleEnded = () => setIdx((p) => (p + 1) % vids.length);

  useEffect(() => {
    if (vidRef.current) {
      vidRef.current.load();
      vidRef.current.play().catch(() => {});
    }
  }, [idx, isMob]);

  return (
    <video
      ref={vidRef}
      className="hero-vid"
      autoPlay
      muted
      playsInline
      onEnded={handleEnded}
      key={vids[idx]}
    >
      <source src={vids[idx]} type="video/mp4" />
    </video>
  );
}

const FALLBACK_FEATURED = [
  { id: 1, name: "Premium Umrah", agency: "ABU Hajj Tours", city: "Mumbai", duration: "15 Days", price: 90000, original: 95000, rating: 4.6, reviews: 128, img: HOTEL_IMAGES[0], hotelStars: 5, dist: "150m", tag: "Most Booked" },
  { id: 2, name: "Royal Hajj Experience", agency: "Al-Safar Travels", city: "Delhi", duration: "21 Days", price: 275000, original: 310000, rating: 4.8, reviews: 214, img: HOTEL_IMAGES[1], hotelStars: 5, dist: "100m", tag: "Top Rated" },
  { id: 3, name: "Family Umrah Deluxe", agency: "Al-Safar Travels", city: "Bangalore", duration: "14 Days", price: 185000, original: 200000, rating: 4.7, reviews: 156, img: HOTEL_IMAGES[2], hotelStars: 5, dist: "120m", tag: "Family Pick" },
  { id: 4, name: "Express Umrah", agency: "ABU Hajj Tours", city: "Mumbai", duration: "15 Days", price: 110000, original: 120000, rating: 4.3, reviews: 86, img: HOTEL_IMAGES[3], hotelStars: 4, dist: "250m", tag: "Value Deal" },
];


function FeaturedCard({ p, idx, onView }) {
  return (
    <div className="fc" style={{ animationDelay: `${idx * 0.1}s` }}>
      <div className="fc-img-wrap">
        <img src={p.img} alt={p.name} className="fc-img" />
        <div className="fc-overlay" />
        <span className="fc-tag">{p.tag}</span>
        <div className="fc-rating">
          <I.Star size={12} filled /> {p.rating}
        </div>
      </div>
      <div className="fc-body">
        <div className="fc-name">{p.name}</div>
        <div className="fc-agency">
          <a href="#" className="agency-link">{p.agency}</a> <I.Verified size={12} />
        </div>
        <div className="fc-meta">
          <I.MapPin size={12} /> {p.city} <span className="fc-sep">·</span> <I.Clock size={12} /> {p.duration}
        </div>
        <div className="fc-hotel">
          <I.Hotel size={12} /> {p.hotelStars}★ · <em className="fc-gold">{p.dist} from Haram</em>
        </div>
        <div className="fc-bottom">
          <div>
            <span className="fc-orig">{formatPrice(p.original)}</span>
            <span className="fc-price">{formatPrice(p.price)}</span>
          </div>
          <button className="fc-btn" onClick={onView}>
            View <I.ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -- Hero Image -- */

/* -- Rotating Text -- */
const rotatingWords = ["Umrah Packages", "Hajj Packages", "Umrah Visa", "Family Packages", "Group Bookings", "5-Star Stays"];

function RotatingText() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIndex(p => (p + 1) % rotatingWords.length); setVisible(true); }, 400);
    }, 3000);
    return () => clearInterval(timer);
  }, []);
  return <span className={`rotating-word ${visible ? "in" : "out"}`}>{rotatingWords[index]}</span>;
}

/* -- Testimonials -- */
const testimonials = [
  { name: "Ahmed Khan", city: "Mumbai", rating: 5, text: "Hujme made our family Umrah trip so easy. We compared 10+ packages and found the perfect one within minutes. The hotel was exactly as described — 5-star, just 150m from Haram.", avatar: "AK" },
  { name: "Fatima Begum", city: "Hyderabad", rating: 5, text: "As a first-time traveler, I was overwhelmed with choices. Hujme's comparison tool helped me see exactly what each package offers. Booked with confidence and had the trip of a lifetime.", avatar: "FB" },
  { name: "Mohammed Rizwan", city: "Delhi", rating: 5, text: "The detailed itinerary view is brilliant — I could see every day planned out before booking. The agency was verified and everything went smoothly. Highly recommend Hujme!", avatar: "MR" },
  { name: "Ayesha Siddiqui", city: "Bangalore", rating: 4, text: "We used the compare feature to evaluate three packages side by side. It saved us hours of research. The transparent pricing with no hidden costs gave us real peace of mind.", avatar: "AS" },
];

/* -- Blog Articles -- */
const articles = [
  { tag: "Hajj Guide", title: "First-Time Hajj: A Complete Step-by-Step Guide for 2026", desc: "Everything you need to know before your first Hajj — from ihram to tawaf, packing essentials, and spiritual preparation tips from seasoned travelers.", read: "8 min read", img: "/hero-kaaba.jpg", color: "#C8963E" },
  { tag: "Umrah Tips", title: "Best Time to Perform Umrah: Month-by-Month Breakdown", desc: "Compare crowd levels, weather, flight prices, and hotel availability across all 12 months to find your ideal Umrah window.", read: "5 min read", img: "/hotel/pexels-iamabdullahsheik-9738980.jpg", color: "#6B8F71" },
  { tag: "Package Tips", title: "How to Choose the Right Hajj Package: 7 Things to Check", desc: "Don't book blindly. Learn what separates a great package from a mediocre one — hotel proximity, flight class, group size, and hidden costs.", read: "6 min read", img: "/hotel/pexels-keeganjchecks-29086307.jpg", color: "#0F1F3D" },
  { tag: "Comparison", title: "Economy vs Premium Packages: Is the Upgrade Worth It?", desc: "We break down the real differences in hotel quality, Haram distance, meal plans, and transport to help you decide where to spend.", read: "7 min read", img: "/hotel/pexels-the-7-hotel-lisbon-1817831-18201945.jpg", color: "#C8963E" },
];

/* -- Self-Help Videos -- */
const helpVideos = [
  { title: "How to Search & Filter Packages on Hujme", duration: "3:24", thumb: "/hotel/pexels-claiton-6836370.jpg", category: "Getting Started" },
  { title: "Comparing Packages Side-by-Side", duration: "4:12", thumb: "/hotel/pexels-vidalbalielojrfotografia-2337843.jpg", category: "Features" },
  { title: "Understanding Package Inclusions & Exclusions", duration: "5:08", thumb: "/hotel/pexels-gaborbalazs97-32458001.jpg", category: "Package Tips" },
  { title: "Booking Flow: From Selection to Payment", duration: "6:30", thumb: "/hero-kaaba-night.jpg", category: "Booking" },
];

/* -- Mockup Browser Frame -- */
function MockupBrowser({ children, url = "hujme.com/search", tilt = "left" }) {
  const tiltStyle = tilt === "left"
    ? { transform: "perspective(1200px) rotateY(-4deg) rotateX(2deg)" }
    : tilt === "right"
    ? { transform: "perspective(1200px) rotateY(4deg) rotateX(2deg)" }
    : {};
  return (
    <div className="mockup-wrap" style={tiltStyle}>
      <div className="mockup-browser">
        <div className="mockup-chrome">
          <div className="mockup-dots"><span className="dot red"/><span className="dot yellow"/><span className="dot green"/></div>
          <div className="mockup-url"><span className="mockup-lock">🔒</span> {url}</div>
          <div style={{width:52}}/>
        </div>
        <div className="mockup-content">{children}</div>
      </div>
    </div>
  );
}

/* -- Mini Search Results Mockup -- */
function SearchMockup() {
  return (
    <div className="mu-search">
      <div className="mu-sidebar">
        <div className="mu-filter-title">Filters</div>
        <div className="mu-filter-group">
          <div className="mu-label">Travel Type</div>
          <div className="mu-chips"><span className="mu-chip active">Umrah</span><span className="mu-chip">Hajj</span></div>
        </div>
        <div className="mu-filter-group">
          <div className="mu-label">Hotel Stars</div>
          <div className="mu-chips"><span className="mu-chip">3★</span><span className="mu-chip">4★</span><span className="mu-chip active">5★</span></div>
        </div>
        <div className="mu-filter-group">
          <div className="mu-label">Price Range</div>
          <div className="mu-slider"><div className="mu-slider-track"><div className="mu-slider-fill"/></div></div>
        </div>
      </div>
      <div className="mu-results">
        <div className="mu-sort"><span>24 packages found</span><span className="mu-sort-btn">Recommended ▾</span></div>
        {[
          { name: "Premium Umrah", price: "₹90,000", rating: "4.6", agency: "ABU Hajj Tours", img: HOTEL_IMAGES[0], tag: "Most Booked" },
          { name: "Royal Hajj", price: "₹2,75,000", rating: "4.8", agency: "Al-Safar Travels", img: HOTEL_IMAGES[1], tag: "Top Rated" },
        ].map((p, i) => (
          <div className="mu-card" key={i}>
            <div className="mu-card-img">
              <img src={p.img} alt={p.name} className="mu-card-photo" />
              <span className="mu-card-tag">{p.tag}</span>
              <span className="mu-card-heart">♡</span>
            </div>
            <div className="mu-card-info">
              <div className="mu-card-name">{p.name}</div>
              <div className="mu-card-agency">{p.agency} ✓</div>
              <div className="mu-card-meta">5★ Hotel · 150m from Haram</div>
              <div className="mu-card-chips"><span>Flights</span><span>Visa</span><span>Meals</span></div>
              <div className="mu-card-bottom">
                <span className="mu-card-price">{p.price}</span>
                <span className="mu-card-rating">★ {p.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -- Mini Package Detail Mockup -- */
function DetailMockup() {
  return (
    <div className="mu-detail">
      <div className="mu-gallery">
        <div className="mu-gallery-main">
          <img src={HOTEL_IMAGES[2]} alt="Gallery main" className="mu-gallery-photo" />
        </div>
        <div className="mu-gallery-thumbs">
          {[HOTEL_IMAGES[3], HOTEL_IMAGES[4], HOTEL_IMAGES[5], HOTEL_IMAGES[6]].map((src, i) => (
            <div key={i} className="mu-thumb">
              <img src={src} alt={`Thumb ${i + 1}`} className="mu-thumb-photo" />
            </div>
          ))}
        </div>
      </div>
      <div className="mu-detail-header">
        <div className="mu-detail-name">Premium Umrah</div>
        <div className="mu-detail-agency">ABU Hajj Tours ✓ · Mumbai · 15 Days</div>
        <div className="mu-detail-rating">★ 4.6 <span>(128 reviews)</span></div>
      </div>
      <div className="mu-tabs">
        {["Overview", "Hotels", "Flights", "Itinerary", "Reviews"].map((t, i) => (
          <span key={i} className={i === 0 ? "mu-tab active" : "mu-tab"}>{t}</span>
        ))}
      </div>
      <div className="mu-detail-body">
        <div className="mu-hotel-card">
          <div className="mu-hotel-img">
            <img src={HOTEL_IMAGES[7]} alt="Hotel" className="mu-hotel-photo" />
          </div>
          <div className="mu-hotel-info">
            <div className="mu-hotel-name">Pullman Zamzam Makkah</div>
            <div className="mu-hotel-stars">★★★★★</div>
            <div className="mu-hotel-dist">150m from Haram</div>
          </div>
        </div>
        <div className="mu-timeline">
          {[
            { day: 1, label: "Departure", color: "#C8963E" },
            { day: 2, label: "Umrah", color: "#6B8F71" },
            { day: 3, label: "Ziyarah", color: "#6B5B8D" },
            { day: 4, label: "Free Day", color: "#E67E22" },
          ].map((d, i) => (
            <div className="mu-timeline-item" key={i}>
              <div className="mu-timeline-dot" style={{ background: d.color }} />
              <div className="mu-timeline-line" style={{ background: d.color, opacity: 0.2 }} />
              <div>
                <span className="mu-timeline-day">Day {d.day}</span> {d.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -- Mini Compare Mockup -- */
function CompareMockup() {
  return (
    <div className="mu-compare">
      <div className="mu-cmp-header">
        {[
          { name: "Premium Umrah", price: "₹90,000", img: HOTEL_IMAGES[0] },
          { name: "Royal Hajj", price: "₹2,75,000", img: HOTEL_IMAGES[8] },
          { name: "Economy Umrah", price: "₹55,000", img: HOTEL_IMAGES[10] },
        ].map((p, i) => (
          <div className="mu-cmp-col" key={i}>
            <div className="mu-cmp-img">
              <img src={p.img} alt={p.name} className="mu-cmp-photo" />
            </div>
            <div className="mu-cmp-name">{p.name}</div>
            <div className="mu-cmp-price">{p.price}</div>
          </div>
        ))}
      </div>
      {[
        { label: "Rating", vals: ["★ 4.6", "★ 4.8", "★ 3.9"], best: 1 },
        { label: "Hotel", vals: ["Pullman 5★", "Hilton 5★", "Al Noor 3★"], best: 1 },
        { label: "Distance", vals: ["150m", "100m", "400m"], best: 1 },
        { label: "Airline", vals: ["Saudi Air", "Etihad", "Air India"], best: -1 },
        { label: "Inclusions", vals: ["6 items", "8 items", "4 items"], best: 1 },
      ].map((r, i) => (
        <div className={`mu-cmp-row ${i % 2 === 0 ? "even" : ""}`} key={i}>
          <div className="mu-cmp-label">{r.label}</div>
          {r.vals.map((v, j) => (
            <div className={`mu-cmp-val ${r.best === j ? "best" : ""}`} key={j}>
              {v}
              {r.best === j && <span className="mu-best-badge">Best</span>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function HujmeHome() {
  const navigate = useNavigate();
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [sfCity, setSfCity] = useState("");
  const [sfType, setSfType] = useState("");
  const [sfMonth, setSfMonth] = useState("");
  const scrollRef = useRef(null);

  const { data: featuredPackages = [] } = useQuery({
    queryKey: ["featured-packages"],
    queryFn: () => searchPackages({ sortBy: "rating", sortOrder: "desc" }),
  });

  const mappedPackages = featuredPackages.slice(0, 4).map((pkg: Package, i: number) => ({
    id: pkg.packageId,
    name: pkg.packageName,
    agency: "Verified Agency",
    city: "",
    duration: pkg.duration,
    price: pkg.price,
    original: pkg.originalPrice,
    rating: pkg.rating ?? 4.5,
    reviews: pkg.reviewCount ?? 0,
    img: HOTEL_IMAGES[i] ?? HOTEL_IMAGES[0],
    hotelStars: 5,
    dist: "150m",
    tag: i === 0 ? "Most Booked" : i === 1 ? "Top Rated" : i === 2 ? "Family Pick" : "Value Deal",
  }));

  const featured = featuredPackages.length > 0 ? mappedPackages : FALLBACK_FEATURED;

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * scrollRef.current.offsetWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (<>
  <Navbar variant="home" />

  {/* -- HERO WITH AUTO-CYCLING VIDEO -- */}
  <section className={`hero ${heroLoaded ? "loaded" : ""}`}>
    <div className="hero-bg">
      <HeroVideo/>
      <div className="hero-overlay"/>
    </div>
    <div className="hero-inner">
      <div className="hero-anim a1"><div className="hero-eyebrow"><span className="hero-eyebrow-dot"/>Trusted by 10,000+ pilgrims</div></div>
      <h1 className="hero-title hero-anim a2">Compare & Book<br/><RotatingText/></h1>
      <p className="hero-sub hero-anim a3">India's first aggregator for Hajj & Umrah travel. Compare packages from 120+ verified agencies side by side — pricing, hotels, flights, and reviews — all in one place.</p>
      <div className="hero-cta-row hero-anim a4">
        <button className="hero-btn-primary" onClick={() => navigate("/search")}>
          Explore Packages <I.ArrowRight size={18} />
        </button>
        <button className="hero-btn-secondary" onClick={() => document.getElementById("hiw")?.scrollIntoView({ behavior: "smooth" })}>
          How It Works
        </button>
      </div>
      <div className="hero-stat-row hero-anim a5">
        <div className="hero-stat"><div className="hero-stat-num"><AnimCounter end={500} suffix="+"/></div><div className="hero-stat-label">Packages</div></div>
        <div className="hero-stat"><div className="hero-stat-num"><AnimCounter end={120} suffix="+"/></div><div className="hero-stat-label">Verified Agencies</div></div>
        <div className="hero-stat"><div className="hero-stat-num">4.8</div><div className="hero-stat-label">Avg. Rating</div></div>
        <div className="hero-stat"><div className="hero-stat-num">24/7</div><div className="hero-stat-label">Support</div></div>
      </div>
    </div>
  </section>

  {/* -- FLOATING SEARCH -- */}
  <div className="search-float">
    <div className="search-card">
      <div className="sf">
        <div className="sf-label">Departure City</div>
        <Select className="sf-csel" value={sfCity} onChange={setSfCity} placeholder="Select your city" icon={<I.MapPin size={15}/>}
          options={[{value:"",label:"Select your city"},{value:"Mumbai",label:"Mumbai"},{value:"Delhi",label:"Delhi"},{value:"Bangalore",label:"Bangalore"},{value:"Hyderabad",label:"Hyderabad"},{value:"Chennai",label:"Chennai"}]} />
      </div>
      <div className="sf">
        <div className="sf-label">Travel Type</div>
        <Select className="sf-csel" value={sfType} onChange={setSfType} placeholder="Select travel type" icon={<I.Tag size={15}/>}
          options={[{value:"",label:"Select travel type"},{value:"Hajj",label:"Hajj"},{value:"Umrah",label:"Umrah"},{value:"Visa",label:"Visa"}]} />
      </div>
      <div className="sf">
        <div className="sf-label">Month</div>
        <Select className="sf-csel" value={sfMonth} onChange={setSfMonth} placeholder="Any Month" icon={<I.Calendar size={15}/>}
          options={[{value:"",label:"Any Month"},{value:"Mar 2026",label:"Mar 2026"},{value:"Apr 2026",label:"Apr 2026"},{value:"May 2026",label:"May 2026"},{value:"Jun 2026",label:"Jun 2026"}]} />
      </div>
      <button className="search-go" onClick={()=>navigate("/search")}><I.Search size={16}/> Search</button>
    </div>
  </div>

  {/* -- TRUST -- */}
  <section className="trust">
    <div className="trust-inner">
      {[
        { icon: <I.Plane size={22} />, cls: "gold", num: 500, s: "+", l: "Packages Listed" },
        { icon: <I.Shield size={22} />, cls: "sage", num: 120, s: "+", l: "Verified Agencies" },
        { icon: <I.Star size={22} filled />, cls: "gold", v: "4.8", l: "Average Rating" },
        { icon: <I.Headset size={22} />, cls: "mid", v: "24/7", l: "Customer Support" },
      ].map((t, i, a) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 0 }}>
          <div className="trust-item">
            <div className={`trust-icon ${t.cls}`}>{t.icon}</div>
            <div>
              <div className="trust-num">{t.v || <AnimCounter end={t.num} suffix={t.s} />}</div>
              <div className="trust-label">{t.l}</div>
            </div>
          </div>
          {i < a.length - 1 && <div className="trust-divider" style={{ marginLeft: 24 }} />}
        </div>
      ))}
    </div>
  </section>

  {/* -- FEATURE 1: Browse & Compare -- */}
  <section className="feature-section">
    <div className="feature-inner">
      <div className="feature-text">
        <div className="feature-eyebrow">Smart Search</div>
        <h2 className="feature-title">Browse & Compare Packages Effortlessly</h2>
        <p className="feature-desc">Find your ideal Hajj or Umrah package with powerful filters. Compare prices, hotels, and amenities from verified agencies — all in one place.</p>
        <div className="feature-bullets">
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Filter size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Advanced Filters</div><div className="feature-bullet-desc">Filter by city, budget, hotel stars, duration & more</div></div></div>
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Images size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Image Galleries</div><div className="feature-bullet-desc">Swipeable photo carousels for every package</div></div></div>
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Heart size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Wishlist & Compare</div><div className="feature-bullet-desc">Save favorites and compare up to 3 side-by-side</div></div></div>
        </div>
      </div>
      <MockupBrowser url="hujme.com/search" tilt="left">
        <SearchMockup/>
      </MockupBrowser>
    </div>
  </section>

  {/* -- FEATURE 2: Package Detail -- */}
  <section className="feature-section">
    <div className="feature-inner reverse">
      <div className="feature-text">
        <div className="feature-eyebrow">Deep Dive</div>
        <h2 className="feature-title">Every Detail at Your Fingertips</h2>
        <p className="feature-desc">Explore packages in depth with our comprehensive detail view. From hotel quality to day-by-day itineraries — make informed decisions with confidence.</p>
        <div className="feature-bullets">
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Eye size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">7-Section Deep Dive</div><div className="feature-bullet-desc">Hotels, Flights, Itinerary, Facilities, Reviews & more</div></div></div>
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Clock size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Color-Coded Itinerary</div><div className="feature-bullet-desc">Day-by-day timeline with activity types at a glance</div></div></div>
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Star size={18} filled/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Verified Reviews</div><div className="feature-bullet-desc">Real traveler ratings with detailed breakdowns</div></div></div>
        </div>
      </div>
      <MockupBrowser url="hujme.com/package/1" tilt="right">
        <DetailMockup/>
      </MockupBrowser>
    </div>
  </section>

  {/* -- FEATURE 3: Compare -- */}
  <section className="feature-section">
    <div className="feature-inner">
      <div className="feature-text">
        <div className="feature-eyebrow">Smart Comparison</div>
        <h2 className="feature-title">Compare Packages Side by Side</h2>
        <p className="feature-desc">Put packages head-to-head across every dimension. Our smart comparison tool automatically highlights the best value in each category.</p>
        <div className="feature-bullets">
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Scales size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">14 Comparison Dimensions</div><div className="feature-bullet-desc">Price, rating, hotels, airline, inclusions & more</div></div></div>
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.Check size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Auto Best-Value Badges</div><div className="feature-bullet-desc">Winning package highlighted per row automatically</div></div></div>
          <div className="feature-bullet"><div className="feature-bullet-icon"><I.MapPin size={18}/></div><div className="feature-bullet-text"><div className="feature-bullet-title">Full Transparency</div><div className="feature-bullet-desc">Inclusions, exclusions & facilities at a glance</div></div></div>
        </div>
      </div>
      <MockupBrowser url="hujme.com/compare" tilt="left">
        <CompareMockup/>
      </MockupBrowser>
    </div>
  </section>

  {/* -- FEATURED PACKAGES -- */}
  <section className="featured"><div className="featured-inner">
    <div className="sec-header"><div><div className="sec-eyebrow">Handpicked for you</div><h2 className="sec-title">Featured Packages</h2><p className="sec-sub">Our most popular and highest-rated packages, curated by our travel experts.</p></div><div className="sec-nav"><button className="sec-nav-btn" onClick={()=>scroll(-1)}><I.ChevronLeft size={18}/></button><button className="sec-nav-btn" onClick={()=>scroll(1)}><I.ChevronRight size={18}/></button></div></div>
    <div className="fc-scroll" ref={scrollRef}>{featured.map((p,i)=><FeaturedCard key={p.id} p={p} idx={i} onView={()=>navigate(`/package/${p.id}`)}/>)}</div>
  </div></section>

  {/* -- HOW IT WORKS -- */}
  <section className="hiw"><div className="hiw-inner"><div className="hiw-header"><div className="sec-eyebrow">Simple Process</div><h2 className="sec-title">How It Works</h2></div>
    <div className="hiw-grid">
      <div className="hiw-step"><div className="hiw-num s1">1</div><div className="hiw-step-title">Search Packages</div><div className="hiw-step-desc">Browse hundreds of packages from verified agencies. Filter by city, budget, duration, and amenities.</div></div>
      <div className="hiw-connector"><div className="hiw-conn-line"/></div>
      <div className="hiw-step"><div className="hiw-num s2">2</div><div className="hiw-step-title">Compare & Choose</div><div className="hiw-step-desc">Compare up to 3 packages side by side. Evaluate hotels, flights, facilities, and reviews at a glance.</div></div>
      <div className="hiw-connector"><div className="hiw-conn-line"/></div>
      <div className="hiw-step"><div className="hiw-num s3">3</div><div className="hiw-step-title">Book Securely</div><div className="hiw-step-desc">Reserve with a small deposit. Add family members, choose your room preference, and pay securely.</div></div>
    </div>
  </div></section>

  {/* -- TESTIMONIALS -- */}
  <section className="testimonials"><div className="testimonials-inner">
    <div className="testimonials-header"><div className="sec-eyebrow">What Pilgrims Say</div><h2 className="sec-title">Trusted by Thousands</h2><p className="sec-sub" style={{margin:"8px auto 0",textAlign:"center"}}>Real experiences from travelers who found their perfect package through Hujme.</p></div>
    <div className="testimonials-grid">
      {testimonials.map((t,i)=>(
        <div className="testimonial-card" key={i} style={{animationDelay:`${i*0.1}s`,animation:"fadeUp 0.6s ease-out both"}}>
          <div className="testimonial-quote">"</div>
          <div className="testimonial-stars">{"★".repeat(t.rating)}{"☆".repeat(5-t.rating)}</div>
          <p className="testimonial-text">{t.text}</p>
          <div className="testimonial-author">
            <div className="testimonial-avatar">{t.avatar}</div>
            <div><div className="testimonial-name">{t.name}</div><div className="testimonial-city">{t.city}</div></div>
          </div>
        </div>
      ))}
    </div>
  </div></section>

  {/* -- BLOGS & ARTICLES -- */}
  <section className="blog-section"><div className="blog-inner">
    <div className="sec-header" style={{marginBottom:40}}>
      <div>
        <div className="sec-eyebrow">Learn & Prepare</div>
        <h2 className="sec-title">Blogs & Articles</h2>
        <p className="sec-sub">Expert guides, travel tips, and comparisons to help you plan your sacred journey with confidence.</p>
      </div>
      <button className="blog-view-all" onClick={()=>navigate("/blog")}>View all articles <I.ArrowRight size={14}/></button>
    </div>
    <div className="blog-grid">
      {articles.map((a,i)=>(
        <article className="blog-card" key={i} style={{animationDelay:`${i*0.1}s`}}>
          <div className="blog-card-img">
            <img src={a.img} alt={a.title} loading="lazy" className="blog-card-photo"/>
            <span className="blog-tag" style={{background:`${a.color}14`,color:a.color,borderColor:`${a.color}30`}}>{a.tag}</span>
          </div>
          <div className="blog-card-body">
            <h3 className="blog-card-title">{a.title}</h3>
            <p className="blog-card-desc">{a.desc}</p>
            <div className="blog-card-footer">
              <span className="blog-read-time"><I.Clock size={12}/> {a.read}</span>
              <span className="blog-read-link">Read article <I.ArrowUpRight size={12}/></span>
            </div>
          </div>
        </article>
      ))}
    </div>
  </div></section>

  {/* -- SELF-HELP VIDEOS -- */}
  <section className="video-section"><div className="video-inner">
    <div className="sec-header" style={{marginBottom:40}}>
      <div>
        <div className="sec-eyebrow">Watch & Learn</div>
        <h2 className="sec-title">Self-Help Videos</h2>
        <p className="sec-sub">Quick video guides to help you get the most out of Hujme — from searching to booking.</p>
      </div>
    </div>
    <div className="video-grid">
      {helpVideos.map((v,i)=>(
        <div className="video-card" key={i} style={{animationDelay:`${i*0.1}s`}}>
          <div className="video-thumb">
            <img src={v.thumb} alt={v.title} loading="lazy" className="video-thumb-photo"/>
            <div className="video-play-overlay"><I.Play size={44}/></div>
            <span className="video-duration">{v.duration}</span>
          </div>
          <div className="video-card-body">
            <span className="video-category">{v.category}</span>
            <h3 className="video-card-title">{v.title}</h3>
          </div>
        </div>
      ))}
    </div>
  </div></section>

  {/* -- CTA BANNER -- */}
  <section className="cta-banner">
    <div className="cta-banner-bg"><img src="/hero-kaaba.jpg" alt=""/></div>
    <div className="cta-banner-inner">
      <h2 className="cta-banner-title">Ready to Begin Your Sacred Journey?</h2>
      <p className="cta-banner-sub">Join thousands of pilgrims who found their perfect package through Hujme. Start comparing verified packages today.</p>
      <button className="hero-btn-primary" style={{margin:"0 auto"}} onClick={()=>navigate("/search")}>Explore Packages <I.ArrowRight size={18}/></button>
    </div>
  </section>

  {/* -- FOOTER -- */}
  <Footer />
  </>);
}
