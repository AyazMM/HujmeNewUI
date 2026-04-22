import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import { Icons as I } from "../lib/icons";
import { formatPrice } from "../lib/utils";
import { getPackage, getPackageHotels, getPackageAirlines, getPackageFacilities } from "../services/package.service";
import { HOTEL_IMAGES } from "../data/images";
import type { Package } from "../types/api";
import Navbar from "../components/layout/navbar";
import "../styles/compare.css";

/* ── fallback data when API is unreachable ── */
const FALLBACK_PACKAGES = [
  {
    id:1, name:"Premium Umrah", agency:"ABU Hajj Tours", verified:true,
    img:"/hotel/pexels-claiton-6836370.jpg", city:"Mumbai", duration:"15 Days", dates:"10 Apr – 25 Apr",
    price:90000, original:95000, rating:4.6, reviews:128, seats:40, available:32,
    hotelMakkah:"Pullman Zamzam Makkah", hotelMakkahStars:5, makkahDist:"150m",
    hotelMadinah:"Leader Al Muna Kareem", hotelMadinahStars:4, madinahDist:"250m",
    airline:"Saudi Arabian Airlines", flightClass:"Economy", roomType:"Sharing (5+)",
    inclusions:["Flights","5★ Hotels","Visa","Airport Transfer","Breakfast & Dinner","Zamzam Water","Travel Insurance","Tour Guide","Ziyarah Tours","Laundry"],
    exclusions:["Lunch","Tips","Extra Baggage","Phone/SIM"],
    facilities:["Zamzam Bottle","Currency Exchange","Doctor On Call","Travel Insurance","E-Luggage Tags","Elevator Access","Ihram Kits","Housekeeping","Medical Assist","Veg Meals","Travel Gift Packs","Visa Assist","VIP Tent","Wheelchair"],
  },
  {
    id:2, name:"Royal Hajj Experience", agency:"Al-Safar Travels", verified:true,
    img:"/hotel/pexels-keeganjchecks-28148280.jpg", city:"Delhi", duration:"21 Days", dates:"5 Jun – 26 Jun",
    price:275000, original:310000, rating:4.8, reviews:214, seats:60, available:18,
    hotelMakkah:"Hilton Suites Makkah", hotelMakkahStars:5, makkahDist:"100m",
    hotelMadinah:"Oberoi Madinah", hotelMadinahStars:5, madinahDist:"80m",
    airline:"Etihad Airways", flightClass:"Business", roomType:"Triple (3)",
    inclusions:["Flights","5★ Hotels","Visa","Private Transport","All Meals","Zamzam Water","Travel Insurance","Personal Guide","Ziyarah Tours","Laundry","Spa Access","Concierge"],
    exclusions:["Shopping","Tips"],
    facilities:["Zamzam Bottle","Currency Exchange","Doctor On Call","Travel Insurance","VIP Tent at Mina","Gourmet Meals","Private Transport","Butler Service","Spa Access","Concierge","E-Luggage Tags","Elevator Access","Ihram Kits","Housekeeping","Medical Assist"],
  },
  {
    id:3, name:"Economy Umrah Special", agency:"Noor Travels", verified:false,
    img:"/hotel/pexels-miles-crisostomo-266064-812628.jpg", city:"Hyderabad", duration:"10 Days", dates:"15 Mar – 25 Mar",
    price:55000, original:62000, rating:3.9, reviews:42, seats:50, available:45,
    hotelMakkah:"Al Noor Plaza", hotelMakkahStars:3, makkahDist:"500m",
    hotelMadinah:"Green Valley Inn", hotelMadinahStars:3, madinahDist:"600m",
    airline:"Air India", flightClass:"Economy", roomType:"Sharing (5+)",
    inclusions:["Flights","3★ Hotels","Visa","Airport Transfer","Basic Meals"],
    exclusions:["Lunch","Dinner","Tips","Extra Baggage","Phone/SIM","Insurance","Laundry","Ziyarah Tours"],
    facilities:["Visa Assist","Airport Transfer","Basic Meals","Housekeeping","Elevator Access"],
  },
];

type ComparePkg = typeof FALLBACK_PACKAGES[number];

/* ── comparison rows ── */
const rows: { label: string; key: string; render: (p: ComparePkg) => React.ReactNode }[] = [
  { label:"Price", key:"price", render: p => <><span className="cm-orig">{formatPrice(p.original)}</span><span className="cm-price">{formatPrice(p.price)}</span><span className="cm-pp">per person</span></> },
  { label:"Rating", key:"rating", render: p => <span className="cm-rating"><I.Star size={14} filled /> {p.rating} <span className="cm-rev">({p.reviews})</span></span> },
  { label:"Duration", key:"duration", render: p => <span className="cm-val">{p.duration}</span> },
  { label:"Dates", key:"dates", render: p => <span className="cm-val">{p.dates}</span> },
  { label:"Departure", key:"city", render: p => <span className="cm-val"><I.MapPin size={13}/> {p.city}</span> },
  { label:"Availability", key:"seats", render: p => <><div className="cm-seats-track"><div className="cm-seats-fill" style={{width:`${((p.seats-p.available)/p.seats)*100}%`}}/></div><span className="cm-seats-text">{p.available} of {p.seats} available</span></> },
  { label:"Makkah Hotel", key:"hotelMakkah", render: p => <><span className="cm-hotel-name">{p.hotelMakkah}</span><span className="cm-hotel-meta"><I.Star size={11} filled/> {p.hotelMakkahStars} Star · <span className="cm-gold">{p.makkahDist}</span></span></> },
  { label:"Madinah Hotel", key:"hotelMadinah", render: p => <><span className="cm-hotel-name">{p.hotelMadinah}</span><span className="cm-hotel-meta"><I.Star size={11} filled/> {p.hotelMadinahStars} Star · <span className="cm-gold">{p.madinahDist}</span></span></> },
  { label:"Airline", key:"airline", render: p => <span className="cm-val"><I.Plane size={13}/> {p.airline}</span> },
  { label:"Flight Class", key:"flightClass", render: p => <span className={`cm-class-badge ${p.flightClass==="Business"?"biz":""}`}>{p.flightClass}</span> },
  { label:"Room Type", key:"roomType", render: p => <span className="cm-val"><I.Bed size={13}/> {p.roomType}</span> },
  { label:"Inclusions", key:"inclusions", render: p => <div className="cm-tags">{p.inclusions.map((t,i) => <span key={i} className="cm-tag incl"><I.Check size={10}/> {t}</span>)}</div> },
  { label:"Exclusions", key:"exclusions", render: p => <div className="cm-tags">{p.exclusions.map((t,i) => <span key={i} className="cm-tag excl"><I.X size={10}/> {t}</span>)}</div> },
  { label:"Facilities", key:"facilities", render: p => <div className="cm-tags">{p.facilities.slice(0,8).map((t,i) => <span key={i} className="cm-tag fac">{t}</span>)}{p.facilities.length>8 && <span className="cm-tag more">+{p.facilities.length-8} more</span>}</div> },
];

/* ── "best" highlight logic ── */
const bestLookup: Record<string, (pkgs: ComparePkg[]) => number | undefined> = {
  price:       pkgs => pkgs.reduce((a, b) => a.price < b.price ? a : b).id,
  rating:      pkgs => pkgs.reduce((a, b) => a.rating > b.rating ? a : b).id,
  seats:       pkgs => pkgs.reduce((a, b) => a.available > b.available ? a : b).id,
  hotelMakkah: pkgs => pkgs.reduce((a, b) => a.hotelMakkahStars > b.hotelMakkahStars ? a : b).id,
  hotelMadinah:pkgs => pkgs.reduce((a, b) => a.hotelMadinahStars > b.hotelMadinahStars ? a : b).id,
  flightClass: pkgs => pkgs.find(p => p.flightClass === "Business")?.id,
  inclusions:  pkgs => pkgs.reduce((a, b) => a.inclusions.length > b.inclusions.length ? a : b).id,
  facilities:  pkgs => pkgs.reduce((a, b) => a.facilities.length > b.facilities.length ? a : b).id,
};

function getBest(key: string, packages: ComparePkg[]): number | null {
  const fn = bestLookup[key];
  return fn ? fn(packages) ?? null : null;
}

const rowIcons: Record<string, typeof I.Tag> = {
  Price:I.Tag, Rating:I.Star, Duration:I.Clock, Dates:I.Calendar,
  Departure:I.MapPin, Availability:I.Users, "Makkah Hotel":I.Hotel,
  "Madinah Hotel":I.Hotel, Airline:I.Plane, "Flight Class":I.Takeoff,
  "Room Type":I.Bed, Inclusions:I.Check, Exclusions:I.XCircle,
  Facilities:I.Shield,
};

/* ── format dates for display ── */
function fmtDate(d?: string): string {
  if (!d) return "";
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? d : dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

export default function ComparePage() {
  const [searchParams] = useSearchParams();
  const idsParam = searchParams.get("ids");
  const packageIds = idsParam
    ? idsParam.split(",").map(Number).filter(n => !isNaN(n) && n > 0)
    : [];

  /* ── Fetch each selected package + its details in parallel ── */
  const packageQueries = useQueries({
    queries: packageIds.map((id) => ({
      queryKey: ["compare-pkg", id],
      queryFn: () => getPackage(id),
      enabled: id > 0,
    })),
  });

  const hotelQueries = useQueries({
    queries: packageIds.map((id) => ({
      queryKey: ["compare-hotels", id],
      queryFn: () => getPackageHotels(id),
      enabled: id > 0,
    })),
  });

  const airlineQueries = useQueries({
    queries: packageIds.map((id) => ({
      queryKey: ["compare-airlines", id],
      queryFn: () => getPackageAirlines(id),
      enabled: id > 0,
    })),
  });

  const facilityQueries = useQueries({
    queries: packageIds.map((id) => ({
      queryKey: ["compare-facilities", id],
      queryFn: () => getPackageFacilities(id),
      enabled: id > 0,
    })),
  });

  const isLoading = packageQueries.some((q) => q.isLoading);
  const hasData = packageQueries.some((q) => q.data);

  /* ── Build compare-ready objects from API data ── */
  const apiPackages: ComparePkg[] = hasData
    ? packageIds
        .map((id, i) => {
          const pkg = packageQueries[i]?.data;
          if (!pkg) return null;

          const hotels = hotelQueries[i]?.data ?? [];
          const airlines = airlineQueries[i]?.data ?? [];
          const facilities = facilityQueries[i]?.data ?? [];

          const makkahHotel = hotels[0];
          const madinahHotel = hotels.length > 1 ? hotels[1] : hotels[0];
          const outbound = airlines[0];

          const apiPkg = pkg as Package & { ratingAverage?: number; agentName?: string; cityName?: string };
          return {
            id: apiPkg.packageId,
            name: apiPkg.packageName ?? "Package",
            agency: apiPkg.agentName ?? "Verified Agency",
            verified: true,
            img: HOTEL_IMAGES[i % HOTEL_IMAGES.length],
            city: apiPkg.cityName ?? "",
            duration: `${apiPkg.duration} Days`,
            dates: `${fmtDate(apiPkg.departureDate)} – ${fmtDate(apiPkg.arrivalDate)}`,
            price: apiPkg.price ?? 0,
            original: apiPkg.originalPrice ?? apiPkg.price ?? 0,
            rating: apiPkg.ratingAverage ?? apiPkg.rating ?? 0,
            reviews: apiPkg.reviewCount ?? 0,
            seats: apiPkg.totalSeats ?? 0,
            available: apiPkg.availableSeats ?? apiPkg.totalSeats ?? 0,
            hotelMakkah: makkahHotel?.hotelName ?? "—",
            hotelMakkahStars: makkahHotel?.hotelRating ?? 0,
            makkahDist: makkahHotel?.distance ?? "—",
            hotelMadinah: madinahHotel?.hotelName ?? "—",
            hotelMadinahStars: madinahHotel?.hotelRating ?? 0,
            madinahDist: madinahHotel?.distance ?? "—",
            airline: outbound?.airline ?? "—",
            flightClass: outbound?.flightClass ?? "Economy",
            roomType: pkg.roomType,
            inclusions: facilities.filter((f) => f.featured).map((f) => f.facilityName ?? "Facility"),
            exclusions: [] as string[],
            facilities: facilities.map((f) => f.facilityName ?? "Facility"),
          } satisfies ComparePkg;
        })
        .filter((p) => p !== null) as ComparePkg[]
    : [];

  const packages = apiPackages.length > 0 ? apiPackages : FALLBACK_PACKAGES;

  const allIds = packages.map((p) => p.id);
  const [removed, setRemoved] = useState<Set<number>>(new Set());
  const shown = packages.filter((p) => allIds.includes(p.id) && !removed.has(p.id));
  const wrapRef = useRef<HTMLDivElement>(null);

  const onTableScroll = (e: React.UIEvent<HTMLDivElement>) => {
    e.currentTarget.classList.toggle("scrolled", e.currentTarget.scrollTop > 10);
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width:768px)");
    if (!mq.matches) return;
    const handler = () => {
      if (wrapRef.current) wrapRef.current.classList.toggle("scrolled", window.scrollY > 200);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* ── loading state ── */
  if (isLoading && packageIds.length > 0) {
    return (
      <>
        <Navbar />
        <div className="page">
          <div className="page-head">
            <Link to="/search" className="back-btn"><I.ArrowLeft size={18} /> Back to Search Results</Link>
            <h1 className="page-title">Compare Packages</h1>
            <p className="page-sub">Loading {packageIds.length} packages...</p>
          </div>
        </div>
      </>
    );
  }

  /* ── no packages selected ── */
  if (packageIds.length === 0 && !FALLBACK_PACKAGES.length) {
    return (
      <>
        <Navbar />
        <div className="page">
          <div className="page-head">
            <Link to="/search" className="back-btn"><I.ArrowLeft size={18} /> Back to Search Results</Link>
            <h1 className="page-title">No Packages Selected</h1>
            <p className="page-sub">Go back to search results and select packages to compare.</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="page-head">
          <Link to="/search" className="back-btn"><I.ArrowLeft size={18}/> Back to Search Results</Link>
          <h1 className="page-title">Compare Packages</h1>
          <p className="page-sub">Comparing {shown.length} packages side by side. Differences are highlighted to help you decide.</p>
        </div>

        <div className="table-wrap" ref={wrapRef} onScroll={onTableScroll}>
          <table className="compare-table">
            <thead>
              <tr>
                <th className="cmp-corner-cell"></th>
                {shown.map(p => (
                  <td key={p.id} className="cmp-header-cell">
                    {shown.length > 2 && <button className="cmp-remove" onClick={() => setRemoved(s => new Set(s).add(p.id))} aria-label="Remove"><I.X size={16}/></button>}
                    <img src={p.img} alt={p.name} className="cmp-img" />
                    <div className="cmp-name">{p.name}</div>
                    <div className="cmp-agency"><a href="#" className="agency-link">{p.agency}</a> {p.verified && <I.Verified size={12}/>}</div>
                    <Link to={`/package/${p.id}`} className="cmp-book primary">View Details</Link>
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => {
                const bestId = getBest(row.key, shown);
                const RowIcon = rowIcons[row.label];
                return (
                  <tr key={ri}>
                    <th>{RowIcon && <span className="row-icon"><RowIcon size={13}/></span>}{row.label}</th>
                    {shown.map(p => (
                      <td key={p.id} className={bestId === p.id ? "best-cell" : ""}>
                        {row.render(p)}
                        {bestId === p.id && ["price","rating","hotelMakkah","hotelMadinah","flightClass","inclusions","facilities"].includes(row.key) && (
                          <div className="best-badge"><I.Star size={10} filled /> Best</div>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
