import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { UiIcons } from "./AgentLayout";
import { formatPrice } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";
import { getAgentByUser } from "../../services/agent.service";
import { getPackagesByAgent, deletePackage } from "../../services/package.service";
import "../../styles/agent-pages.css";

const FALLBACK_PKGS=[
  {id:1,name:"Premium Umrah Package",type:"Umrah",status:"active",city:"Mumbai, Maharashtra",dur:"15 Days",seats:40,avail:13,price:95000,orig:105000,disc:10,rating:4.8,reviews:42,views:319,ago:"2 weeks ago",amenities:["Meal Supplement","Guided Quran Transfer","Travel Gift Packs","Zamzam Water"],room:"B1 QUAD (4 Beds)"},
  {id:2,name:"Golden Umrah Packages",type:"Umrah",status:"active",city:"Mumbai, Maharashtra",dur:"25 Days",seats:60,avail:14,price:120000,orig:150000,disc:20,rating:5.0,reviews:80,views:512,ago:"1 month ago",amenities:["Buffet Meals","Basic Etc.","Travel Gift Packs"],room:"B1 DOUBLE (2 Beds)"},
  {id:3,name:"Premium Umrah Express",type:"Umrah",status:"inactive",city:"Delhi",dur:"10 Days",seats:30,avail:30,price:78000,orig:90000,disc:13,rating:4.2,reviews:2,views:87,ago:"1 week ago",amenities:["Zamzam Bottle","Currency Exchange","Travel Insurance"],room:"B1 TWIN (2 Beds)"},
];

export default function Dashboard(){
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: agentData } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  const { data: apiPackages } = useQuery({
    queryKey: ["agent-packages", agentData?.agentId],
    queryFn: () => getPackagesByAgent(agentData!.agentId),
    enabled: !!agentData?.agentId,
  });

  const mapped = apiPackages
    ? apiPackages.map(pkg => ({
        id: pkg.packageId,
        name: pkg.packageName,
        type: pkg.packageType || "Umrah",
        status: pkg.status || "active",
        city: "",
        dur: pkg.duration || "",
        seats: pkg.totalSeats || 0,
        avail: pkg.availableSeats ?? pkg.totalSeats ?? 0,
        price: pkg.price,
        orig: pkg.originalPrice,
        disc: pkg.originalPrice ? Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100) : 0,
        rating: pkg.rating ?? 0,
        reviews: pkg.reviewCount ?? 0,
        views: pkg.viewCount ?? 0,
        ago: pkg.createdAt ? new Date(pkg.createdAt).toLocaleDateString() : "",
        amenities: [] as string[],
        room: pkg.roomType || "",
      }))
    : FALLBACK_PKGS;

  const [pkgs,setPkgs]=useState(FALLBACK_PKGS);
  const displayPkgs = apiPackages ? mapped : pkgs;

  const toggle=(id: number)=>setPkgs(p=>p.map(x=>x.id===id?{...x,status:x.status==="active"?"inactive":"active"}:x));

  const deleteMutation = useMutation({
    mutationFn: deletePackage,
    onSuccess: () => {
      toast.success("Package deleted");
      queryClient.invalidateQueries({ queryKey: ["agent-packages", agentData?.agentId] });
    },
    onError: () => {
      toast.error("Failed to delete package");
    },
  });

  return(
    <>
      <div className="u-ph">
        <div><div className="u-pt">Packages</div><div className="u-ps">Manage your packages and bookings.</div></div>
        <Link to="/agent/packages/new" className="u-btn u-btn-p u-btn-md"><UiIcons.Plus size={16}/>Add package</Link>
      </div>

      {displayPkgs.map(p=>(
        <div className="dp-card" key={p.id}>
          <div className="dp-main">
            <div className="dp-img">🕌<span className="dp-type">{p.type}</span></div>
            <div className="dp-body">
              <div className="dp-name">{p.name}</div>
              <div className="dp-meta">
                <span>📍 {p.city}</span>
                <span>📅 {p.dur}</span>
                <span style={{color:"var(--g400)"}}>Launched {p.ago}</span>
              </div>
              <div className="dp-chips">{p.amenities.map(a=><span className="dp-chip" key={a}>{a}</span>)}</div>
              <div className="dp-pr">
                <span className="dp-now">{formatPrice(p.price)}</span>
                <span className="dp-was">{formatPrice(p.orig)}</span>
                <span className="u-bdg u-bdg-ok"><span className="u-bdg-dot"/>{p.disc}% off</span>
                <span className="dp-room">{p.room}</span>
                <span className="dp-avail"><span className="dp-avail-dot"/>{p.avail} of {p.seats} seats</span>
              </div>
              <div className="dp-acts">
                <Link to="/agent/packages/new" className="u-btn u-btn-s u-btn-sm"><UiIcons.Edit size={14}/>Edit</Link>
                <button className="u-btn u-btn-s u-btn-sm" onClick={()=>window.open(`/package/${p.id}`,"_blank")}><UiIcons.Eye size={14}/>Preview</button>
                <button className="u-btn u-btn-s u-btn-sm"><UiIcons.Copy size={14}/>Duplicate</button>
                <button className="u-btn u-btn-d u-btn-sm" onClick={()=>deleteMutation.mutate(p.id)}><UiIcons.Trash size={14}/>Delete</button>
              </div>
            </div>
            <div className="dp-right">
              <div className="dp-tog-w">
                <span className="dp-tog-l">{p.status==="active"?"Active":"Inactive"}</span>
                <button className={`dp-tog ${p.status==="active"?"on":"off"}`} onClick={()=>toggle(p.id)}/>
              </div>
              <div className="dp-rating">
                <span className="dp-stars">{"★".repeat(Math.floor(p.rating))}</span>
                <span style={{color:"var(--g700)",fontSize:14,fontWeight:600,marginLeft:4}}>{p.rating}</span>
                <div className="dp-rv">{p.reviews} reviews</div>
              </div>
              <div className="dp-views"><UiIcons.Eye size={16}/>{p.views} views</div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
