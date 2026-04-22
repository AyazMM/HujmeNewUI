import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { UiIcons } from "./AgentLayout";
import { useAuth } from "../../context/AuthContext";
import { getAgentByUser } from "../../services/agent.service";
import { createPackage } from "../../services/package.service";
import {
  getCountries,
  getStatesByCountry,
  getCitiesByState,
} from "../../services/lookup.service";
import api from "../../lib/api";
import "../../styles/agent-pages.css";

const AIRLINES=["Air India","IndiGo","SpiceJet","Saudi Airlines","Emirates","Etihad","Flydubai","Air Arabia","Qatar Airways"];
const DEP_AP=["Mumbai (BOM)","Delhi (DEL)","Hyderabad (HYD)","Chennai (MAA)","Bengaluru (BLR)","Kolkata (CCU)","Ahmedabad (AMD)","Kochi (COK)"];
const ARR_AP=["Jeddah (JED)","Madinah (MED)","Riyadh (RUH)"];
const LAY_AP=["Dubai (DXB)","Doha (DOH)","Abu Dhabi (AUH)","Muscat (MCT)","Bahrain (BAH)","Kuwait (KWI)"];
const FCLS=["Economy","Premium Economy","Business","First Class"];
const ROOMS=["Single","Double","Twin","Triple","Quad"];
const PTYPES=["Standard","Premium","Executive","Budget"];
const TTYPES=["Hajj","Umrah","Both"];
const FACS={inc:[{id:1,n:"24/7 Water Supply",d:"Continuous availability in all areas."},{id:2,n:"24/7 Chat Support",d:"Instant travel query assistance."},{id:3,n:"24/7 Helpdesk",d:"Round-the-clock phone accessibility."},{id:4,n:"Power Backup",d:"Uninterrupted electricity."},{id:5,n:"AC Accommodation",d:"Rooms with AC, Wi-Fi, bathrooms."},{id:6,n:"Zamzam Water",d:"Zamzam water during the trip."},{id:7,n:"Guided Tours",d:"Guide for historical sites."}],exc:[{id:10,n:"24 Hour Security",d:"On-site security."},{id:11,n:"5 Star Hotel",d:"Premium near Haram."},{id:12,n:"Air Purification",d:"Air filter systems."},{id:13,n:"Airport Pickup",d:"Pickup/drop-off services."},{id:14,n:"Travel Insurance",d:"Insurance coverage."},{id:15,n:"Laundry Service",d:"Daily laundry."},{id:16,n:"Private Transport",d:"Dedicated bus."}]};

function Ring({s,t}:{s:number;t:number}){const r=28,c=2*Math.PI*r,p=(s-1)/t;return(<div style={{display:"flex",flexDirection:"column",alignItems:"center"}}><svg width={68} height={68} viewBox="0 0 72 72"><circle cx={36} cy={36} r={r} fill="none" stroke="#EDEDEB" strokeWidth={4}/><circle cx={36} cy={36} r={r} fill="none" stroke="#0F1F3D" strokeWidth={4} strokeDasharray={c} strokeDashoffset={c-p*c} strokeLinecap="round" transform="rotate(-90 36 36)" style={{transition:"stroke-dashoffset .4s ease"}}/><text x={36} y={41} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1A1A16" fontFamily="Plus Jakarta Sans">{s}/{t}</text></svg></div>);}

const SN=["Basic Details","Hotel Details","Flight Details","Facilities"];
function StepBar({c:cur}:{c:number}){return(<div className="sb">{SN.map((l,i)=>{const n=i+1,d=n<cur,a=n===cur;return(<div className="sb-i" key={i}><div className={`sb-c ${d?"d":a?"a":"f"}`}>{d?"✓":n}</div><div className={`sb-l ${d||a?"on":"off"}`}>{l}</div>{i<3&&<div className={`sb-ln ${n<cur?"fl":""}`}/>}</div>)})}</div>);}

/* ── Location query props passed from parent into S1 ── */
interface LocationQueries {
  countries: { countryId?: number; countryName?: string }[];
  states: { stateId?: number; stateName?: string }[];
  cities: { cityId?: number; cityName?: string }[];
  countryId: number | null;
  stateId: number | null;
  cityId: number | null;
  setCountryId: (id: number | null) => void;
  setStateId: (id: number | null) => void;
  setCityId: (id: number | null) => void;
}

function S1({d,ch,loc}:{d:Record<string,string>;ch:(v:Record<string,string>)=>void;loc:LocationQueries}){
  const s=(k:string)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>{ch({...d,[k]:e.target.value})};
  return(<div>
    <div className="u-sec">Package information</div>
    <div className="u-fr"><div><label className="u-lb">Package name <span className="rq">*</span></label><input className="u-in" placeholder="Enter package name" value={d.name} onChange={s("name")}/></div></div>
    <div className="u-fr c3"><div><label className="u-lb">Travel type</label><div style={{display:"flex",gap:8,marginTop:4,flexWrap:"wrap"}}>{TTYPES.map(t=><button key={t} type="button" onClick={()=>ch({...d,tt:t})} className={`ap-chip ${d.tt===t?"on":""}`}>{t}</button>)}</div></div>
    <div><label className="u-lb">Package type</label><select className="u-sl" value={d.pt} onChange={s("pt")}><option value="">Select</option>{PTYPES.map(t=><option key={t}>{t}</option>)}</select></div>
    <div><label className="u-lb">Room type</label><select className="u-sl" value={d.rt} onChange={s("rt")}><option value="">Choose</option>{ROOMS.map(t=><option key={t}>{t}</option>)}</select></div></div>
    <div className="u-sec" style={{marginTop:24}}>Location</div>
    <div className="u-fr c3">
      <div><label className="u-lb">Country</label><select className="u-sl" value={loc.countryId ?? ""} onChange={e=>{const v=Number(e.target.value);loc.setCountryId(v||null);loc.setStateId(null);loc.setCityId(null);}}><option value="">Select</option>{loc.countries.map(c=><option key={c.countryId} value={c.countryId}>{c.countryName}</option>)}</select></div>
      <div><label className="u-lb">State</label><select className="u-sl" value={loc.stateId ?? ""} onChange={e=>{const v=Number(e.target.value);loc.setStateId(v||null);loc.setCityId(null);}} disabled={!loc.countryId}><option value="">Select</option>{loc.states.map(x=><option key={x.stateId} value={x.stateId}>{x.stateName}</option>)}</select></div>
      <div><label className="u-lb">City</label><select className="u-sl" value={loc.cityId ?? ""} onChange={e=>{loc.setCityId(Number(e.target.value)||null);}} disabled={!loc.stateId}><option value="">Select</option>{loc.cities.map(x=><option key={x.cityId} value={x.cityId}>{x.cityName}</option>)}</select></div>
    </div>
    <div className="u-sec" style={{marginTop:24}}>Pricing & availability</div>
    <div className="u-fr c3"><div><label className="u-lb">Current price (₹)</label><input className="u-in" type="number" placeholder="95000" value={d.price} onChange={s("price")}/></div><div><label className="u-lb">Original price (₹)</label><input className="u-in" type="number" placeholder="110000" value={d.orig} onChange={s("orig")}/></div><div><label className="u-lb">Min. booking (₹)</label><input className="u-in" type="number" placeholder="2000" value={d.minB} onChange={s("minB")}/></div></div>
    <div className="u-fr c3"><div><label className="u-lb">Total seats</label><input className="u-in" type="number" placeholder="40" value={d.seats} onChange={s("seats")}/></div><div><label className="u-lb">Duration</label><input className="u-in" placeholder="15 Days" value={d.dur} onChange={s("dur")}/></div></div>
    <div className="u-sec" style={{marginTop:24}}>Travel dates</div>
    <div className="u-fr c3"><div><label className="u-lb">Departure date</label><input className="u-in" type="date" value={d.dd} onChange={s("dd")}/></div><div><label className="u-lb">Departure time</label><input className="u-in" type="time" value={d.dt} onChange={s("dt")}/></div><div><label className="u-lb">Arrival date</label><input className="u-in" type="date" value={d.ad} onChange={s("ad")}/></div></div>
    <div className="u-fr"><div><label className="u-lb">Description</label><textarea className="u-ta" placeholder="Describe the package..." value={d.desc} onChange={s("desc")} rows={4}/></div></div>
    <div className="u-fr"><div><label className="u-lb">Notes</label><textarea className="u-ta" placeholder="Internal notes..." value={d.notes} onChange={s("notes")} rows={3}/></div></div>
  </div>);
}

function S2({hotels,onAdd,onRm}:{hotels:Array<Record<string,unknown>>;onAdd:(h:Record<string,unknown>)=>void;onRm:(id:number)=>void}){
  const [f,sF]=useState({name:"",mapUrl:"",ci:"",cit:"12:00",co:"",cot:"11:00"});
  const s=(k:string)=>(e:React.ChangeEvent<HTMLInputElement>)=>sF(p=>({...p,[k]:e.target.value}));
  const days=()=>{if(!f.ci||!f.co)return 0;return Math.max(0,Math.round((new Date(f.co).getTime()-new Date(f.ci).getTime())/864e5))};
  const add=()=>{if(!f.name)return;onAdd({...f,days:days(),id:Date.now()});sF({name:"",mapUrl:"",ci:"",cit:"12:00",co:"",cot:"11:00"})};
  const getEmbed=(url:string)=>{if(!url)return null;const m=url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);if(m)return `https://maps.google.com/maps?q=${m[1]},${m[2]}&z=15&output=embed`;if(url.includes("place/"))return `https://maps.google.com/maps?q=${encodeURIComponent(url.split("place/")[1]?.split("/")[0]||"")}&z=15&output=embed`;return null};
  return(<div>
    {hotels.length>0&&<><div className="u-sec">Added hotels ({hotels.length})</div>{hotels.map(h=><div key={h.id as number} className="ap-item" style={{flexDirection:"column",gap:10}}>
      <div style={{display:"flex",justifyContent:"space-between",width:"100%",alignItems:"flex-start",gap:8,flexWrap:"wrap"}}>
        <div><div style={{fontWeight:600,fontSize:13,color:"var(--g900)"}}>🏨 {h.name as string}</div><div style={{fontSize:12,color:"var(--g500)",marginTop:3}}>Check-in: {h.ci as string} {h.cit as string} — Check-out: {h.co as string} {h.cot as string}{(h.days as number)>0&&<> · <strong style={{color:"var(--g700)"}}>{h.days as number} nights</strong></>}</div></div>
        <button className="u-btn u-btn-d u-btn-sm" onClick={()=>onRm(h.id as number)}><UiIcons.Trash size={14}/>Remove</button>
      </div>
      {h.mapUrl&&getEmbed(h.mapUrl as string)&&<iframe src={getEmbed(h.mapUrl as string)!} width="100%" height="140" style={{border:"none",borderRadius:8}} loading="lazy" title={(h.name as string)+" map"}/>}
    </div>)}</>}
    <div className="u-sec" style={{marginTop:hotels.length?24:0}}>Add hotel</div>
    <div className="u-fr c2"><div><label className="u-lb">Hotel name</label><input className="u-in" placeholder="Hotel name" value={f.name} onChange={s("name")}/></div><div><label className="u-lb">Google Maps link</label><input className="u-in" placeholder="Paste Google Maps URL" value={f.mapUrl} onChange={s("mapUrl")}/></div></div>
    {f.mapUrl&&getEmbed(f.mapUrl)&&<div style={{marginBottom:16,borderRadius:8,overflow:"hidden",border:"1px solid var(--g200)"}}><iframe src={getEmbed(f.mapUrl)!} width="100%" height="160" style={{border:"none",display:"block"}} loading="lazy" title="Map preview"/></div>}
    <div className="u-fr c2"><div><label className="u-lb">Check-in date</label><input className="u-in" type="date" value={f.ci} onChange={s("ci")}/></div><div><label className="u-lb">Check-in time</label><input className="u-in" type="time" value={f.cit} onChange={s("cit")}/></div></div>
    <div className="u-fr c2"><div><label className="u-lb">Check-out date</label><input className="u-in" type="date" value={f.co} onChange={s("co")}/></div><div><label className="u-lb">Check-out time</label><input className="u-in" type="time" value={f.cot} onChange={s("cot")}/></div></div>
    {days()>0&&<div className="ap-info">📅 Total stay: {days()} night{days()!==1?"s":""}</div>}
    <button type="button" className="u-btn u-btn-p u-btn-md" style={{width:"100%",justifyContent:"center"}} onClick={add}><UiIcons.Plus size={16}/>Add hotel to package</button>
  </div>);
}

function S3({flights,onAdd,onRm}:{flights:Array<Record<string,unknown>>;onAdd:(f:Record<string,unknown>)=>void;onRm:(id:number)=>void}){
  const blank={airline:"",fno:"",fcls:"",ftype:"direct",dap:"",dd:"",dtime:"08:00",aap:"",adate:"",atime:"12:00",lays:[] as Array<{id:number;ap:string;at:string;dt:string}>};
  const [f,sF]=useState(blank);
  const s=(k:string)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>sF(p=>({...p,[k]:e.target.value}));
  const addLay=()=>sF(p=>({...p,lays:[...p.lays,{id:Date.now(),ap:"",at:"",dt:""}]}));
  const setLay=(id:number,k:string,v:string)=>sF(p=>({...p,lays:p.lays.map(l=>l.id===id?{...l,[k]:v}:l)}));
  const rmLay=(id:number)=>sF(p=>({...p,lays:p.lays.filter(l=>l.id!==id)}));
  const durFmt=(a:string,d:string)=>{if(!a||!d)return"";const[ah,am]=a.split(":").map(Number),[dh,dm]=d.split(":").map(Number);const diff=(dh*60+dm)-(ah*60+am);return diff<=0?"":Math.floor(diff/60)+"h "+diff%60+"m";};
  const add=()=>{if(!f.airline)return;onAdd({...f,id:Date.now()});sF(blank)};

  return(<div>
    {flights.length>0&&<><div className="u-sec">Added flights ({flights.length})</div>{flights.map(fl=><div key={fl.id as number} className="ap-item"><div><div style={{fontWeight:600,fontSize:14,color:"var(--g900)"}}>✈️ {(fl.fno as string)||"—"} <span className={`u-bdg ${(fl.ftype as string)==="layover"?"u-bdg-warn":"u-bdg-ok"}`} style={{marginLeft:6}}><span className="u-bdg-dot"/>{(fl.ftype as string)==="layover"?"Layover":"Direct"}</span></div><div style={{fontSize:13,color:"var(--g500)",marginTop:4}}>{fl.airline as string} · {fl.fcls as string} · {fl.dap as string} → {(fl.ftype as string)==="layover"&&(fl.lays as Array<{ap:string}>).length?(fl.lays as Array<{ap:string}>).filter(l=>l.ap).map(l=>l.ap.split(" ")[0]).join(" → ")+" → ":""}{fl.aap as string}</div></div><button className="u-btn u-btn-d u-btn-sm" onClick={()=>onRm(fl.id as number)}><UiIcons.Trash size={14}/>Remove</button></div>)}</>}

    <div className="u-sec" style={{marginTop:flights.length?24:0}}>Add flight segment</div>
    <div className="u-fr c3"><div><label className="u-lb">Airline</label><select className="u-sl" value={f.airline} onChange={s("airline")}><option value="">Select</option>{AIRLINES.map(a=><option key={a}>{a}</option>)}</select></div><div><label className="u-lb">Flight number</label><input className="u-in" placeholder="AI-317/2" value={f.fno} onChange={s("fno")}/></div><div><label className="u-lb">Flight class</label><select className="u-sl" value={f.fcls} onChange={s("fcls")}><option value="">Select</option>{FCLS.map(c=><option key={c}>{c}</option>)}</select></div></div>

    <div style={{marginBottom:20}}><label className="u-lb">Flight type</label><div style={{display:"flex",gap:8,marginTop:6}}>{["direct","layover"].map(t=><button key={t} type="button" onClick={()=>sF(p=>({...p,ftype:t}))} className={`ap-chip ${f.ftype===t?"on":""}`}>{t==="direct"?"✈ Direct":"🔀 Layover"}</button>)}</div></div>

    {f.ftype==="layover"&&<div className="ap-lay-sec">
      <div style={{fontSize:14,fontWeight:600,color:"var(--g900)",marginBottom:12}}>Layover stops</div>
      {f.lays.map((l,i)=>{const dur=durFmt(l.at,l.dt);return(<div key={l.id} className="ap-lay-row"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><span style={{fontSize:13,fontWeight:600,color:"var(--g700)"}}>Stop {i+1}</span>{dur&&<span className="u-bdg u-bdg-warn"><span className="u-bdg-dot"/>⏱ {dur}</span>}<button type="button" onClick={()=>rmLay(l.id)} className="u-btn u-btn-t" style={{padding:4,color:"var(--err500)"}}><UiIcons.Trash size={14}/></button></div>
        <div className="u-fr c3"><div><label className="u-lb">Airport</label><select className="u-sl" value={l.ap} onChange={e=>setLay(l.id,"ap",e.target.value)}><option value="">Select</option>{LAY_AP.map(a=><option key={a}>{a}</option>)}</select></div><div><label className="u-lb">Arrival</label><input className="u-in" type="time" value={l.at} onChange={e=>setLay(l.id,"at",e.target.value)}/></div><div><label className="u-lb">Departure</label><input className="u-in" type="time" value={l.dt} onChange={e=>setLay(l.id,"dt",e.target.value)}/></div></div>
      </div>)})}
      {f.lays.length>0&&<div className="ap-tl">{[{label:f.dap||"Departure",cls:"dep"},...f.lays.map((l,i)=>({label:l.ap?l.ap.split(" ")[0]:`Stop ${i+1}`,cls:"stop"})),{label:f.aap||"Arrival",cls:"arr"}].map((n,i,a)=><div key={i} style={{display:"flex",alignItems:"center",flex:i<a.length-1?1:0}}><div style={{display:"flex",flexDirection:"column",alignItems:"center"}}><div className={`tl-dot ${n.cls}`}/><div className="tl-lb">{n.label}</div></div>{i<a.length-1&&<div className="tl-line"/>}</div>)}</div>}
      <button type="button" className="ap-add-stop" onClick={addLay}><UiIcons.Plus size={14}/>Add layover stop</button>
    </div>}

    <div className="ap-fb"><div className="ap-fbl"><div style={{fontSize:14,fontWeight:600,color:"var(--g900)",marginBottom:12}}>🛫 Departure</div><div className="u-fr"><div><label className="u-lb">Airport</label><select className="u-sl" value={f.dap} onChange={s("dap")}><option value="">Select</option>{DEP_AP.map(a=><option key={a}>{a}</option>)}</select></div></div><div className="u-fr c2"><div><label className="u-lb">Date</label><input className="u-in" type="date" value={f.dd} onChange={s("dd")}/></div><div><label className="u-lb">Time</label><input className="u-in" type="time" value={f.dtime} onChange={s("dtime")}/></div></div></div>
    <div className="ap-fbl"><div style={{fontSize:14,fontWeight:600,color:"var(--g900)",marginBottom:12}}>🛬 Arrival</div><div className="u-fr"><div><label className="u-lb">Airport</label><select className="u-sl" value={f.aap} onChange={s("aap")}><option value="">Select</option>{ARR_AP.map(a=><option key={a}>{a}</option>)}</select></div></div><div className="u-fr c2"><div><label className="u-lb">Date</label><input className="u-in" type="date" value={f.adate} onChange={s("adate")}/></div><div><label className="u-lb">Time</label><input className="u-in" type="time" value={f.atime} onChange={s("atime")}/></div></div></div></div>
    <button type="button" className="u-btn u-btn-p u-btn-md" style={{width:"100%",justifyContent:"center",marginTop:20}} onClick={add}><UiIcons.Plus size={16}/>Add flight to package</button>
  </div>);
}

function FacilityList({ items, label, sel, tog }: { items: { id: number; n: string; d: string }[]; label: string; sel: number[]; tog: (id: number) => void }) {
  const isSelected = (id: number) => sel.includes(id);
  return (
    <>
      <div className="u-sec">{label}</div>
      <div className="ap-facs">
        {items.map(f => (
          <label key={f.id} className={`ap-fac ${isSelected(f.id) ? "on" : ""}`}>
            <input type="checkbox" hidden checked={isSelected(f.id)} onChange={() => tog(f.id)} />
            <div className={`ap-fchk ${isSelected(f.id) ? "on" : ""}`}>
              {isSelected(f.id) && <UiIcons.Check size={12} />}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "var(--g700)" }}>{f.n}</div>
              <div style={{ fontSize: 13, color: "var(--g500)", marginTop: 2 }}>{f.d}</div>
            </div>
          </label>
        ))}
      </div>
    </>
  );
}

function S4({ sel, tog }: { sel: number[]; tog: (id: number) => void }) {
  return (
    <div>
      <FacilityList items={FACS.inc} label="Included services" sel={sel} tog={tog} />
      <div style={{ marginTop: 28 }}>
        <FacilityList items={FACS.exc} label="Excluded services" sel={sel} tog={tog} />
      </div>
    </div>
  );
}

export default function AddPackage(){
  const go=useNavigate();
  const { user } = useAuth();
  const [step,setStep]=useState(1);
  const [basic,setBasic]=useState<Record<string,string>>({name:"",tt:"Umrah",pt:"",rt:"",price:"",orig:"",minB:"",seats:"",dur:"",dd:"",dt:"",ad:"",desc:"",notes:""});
  const [hotels,setHotels]=useState<Array<Record<string,unknown>>>([]);
  const [flights,setFlights]=useState<Array<Record<string,unknown>>>([]);
  const [facs,setFacs]=useState<number[]>([]);
  const togFac=(id:number)=>setFacs(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);

  /* ── location state (API-driven) ── */
  const [countryId, setCountryId] = useState<number | null>(null);
  const [stateId, setStateId] = useState<number | null>(null);
  const [cityId, setCityId] = useState<number | null>(null);

  const { data: countries = [] } = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  const { data: states = [] } = useQuery({
    queryKey: ["states", countryId],
    queryFn: () => getStatesByCountry(countryId!),
    enabled: !!countryId,
  });

  const { data: cities = [] } = useQuery({
    queryKey: ["cities", stateId],
    queryFn: () => getCitiesByState(stateId!),
    enabled: !!stateId,
  });

  /* ── get agentId from authenticated user ── */
  const { data: agent } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  /* ── publish mutation chain ── */
  const publishMutation = useMutation({
    mutationFn: async () => {
      if (!agent?.agentId) throw new Error("Agent profile not found");
      if (!basic.name) throw new Error("Package name is required");

      /* 1. Create the base package */
      const pkg = await createPackage({
        agentId: agent.agentId,
        packageName: basic.name,
        packageType: basic.pt || undefined,
        travelType: basic.tt || undefined,
        roomType: basic.rt || undefined,
        description: basic.desc || undefined,
        price: basic.price ? Number(basic.price) : undefined,
        originalPrice: basic.orig ? Number(basic.orig) : undefined,
        minBookingAmt: basic.minB ? Number(basic.minB) : undefined,
        duration: basic.dur || undefined,
        departureDate: basic.dd || undefined,
        arrivalDate: basic.ad || undefined,
        departureTime: basic.dt || undefined,
        totalSeats: basic.seats ? Number(basic.seats) : undefined,
        notes: basic.notes || undefined,
        countryId: countryId ?? undefined,
        stateId: stateId ?? undefined,
        cityId: cityId ?? undefined,
      });

      const packageId = pkg.packageId;

      /* 2. Add hotels */
      for (const h of hotels) {
        await api.post("/package-hotels", {
          packageId,
          hotelName: h.name,
          address: h.mapUrl || undefined,
          checkInDate: h.ci || undefined,
          checkOutDate: h.co || undefined,
        });
      }

      /* 3. Add flights */
      for (const fl of flights) {
        await api.post("/package-airlines", {
          packageId,
          airline: fl.airline,
          flightNumber: fl.fno || undefined,
          flightClass: fl.fcls || undefined,
          departureAirport: fl.dap || undefined,
          departureDate: fl.dd || undefined,
          departureTime: fl.dtime || undefined,
          arrivalAirport: fl.aap || undefined,
          arrivalDate: fl.adate || undefined,
          arrivalTime: fl.atime || undefined,
          stops: (fl.ftype === "layover" && Array.isArray(fl.lays)) ? (fl.lays as unknown[]).length : 0,
        });
      }

      /* 4. Add facilities */
      if (facs.length > 0) {
        await api.post("/package-facilities/bulk-create", {
          packageId,
          facilityIds: facs,
        });
      }

      return pkg;
    },
    onSuccess: () => {
      toast.success("Package published successfully!");
      go("/agent/dashboard");
    },
    onError: (err: unknown) => {
      const axiosErr = err as { response?: { data?: { message?: string } }; message?: string };
      const msg = axiosErr.response?.data?.message || axiosErr.message || "Failed to create package";
      toast.error(msg);
    },
  });

  return(
    <>
      <div className="u-ph"><div><div className="u-pt">Add new package</div><div className="u-ps">Fill in the details to create a new package.</div></div></div>
      <StepBar c={step}/>
      <div className="sb-mob"><Ring s={step} t={4}/></div>

      <div className="ap-card">
        {step===1&&<S1 d={basic} ch={setBasic} loc={{countries,states,cities,countryId,stateId,cityId,setCountryId,setStateId,setCityId}}/>}
        {step===2&&<S2 hotels={hotels} onAdd={h=>setHotels(p=>[...p,h])} onRm={id=>setHotels(p=>p.filter(h=>h.id!==id))}/>}
        {step===3&&<S3 flights={flights} onAdd={f=>setFlights(p=>[...p,f])} onRm={id=>setFlights(p=>p.filter(f=>f.id!==id))}/>}
        {step===4&&<S4 sel={facs} tog={togFac}/>}

        <div className="ap-foot">
          {step>1?<button className="u-btn u-btn-s u-btn-md" onClick={()=>setStep(s=>s-1)}>Back</button>:<button className="u-btn u-btn-s u-btn-md" onClick={()=>go("/agent/dashboard")}>Cancel</button>}
          {step<4?<button className="u-btn u-btn-p u-btn-md" onClick={()=>setStep(s=>s+1)}>Continue</button>:<button className="u-btn u-btn-p u-btn-md" onClick={()=>publishMutation.mutate()} disabled={publishMutation.isPending}>{publishMutation.isPending ? "Publishing..." : "Publish Package"}</button>}
        </div>
      </div>
    </>
  );
}
