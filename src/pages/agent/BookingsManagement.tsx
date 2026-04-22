import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { getAgentByUser } from "../../services/agent.service";
import { getPackagesByAgent } from "../../services/package.service";
import { getBookingsByUser } from "../../services/booking.service";
import { UiIcons } from "./AgentLayout";
import { formatPrice } from "../../lib/utils";
import StatusBadge from "../../components/ui/StatusBadge";
import "../../styles/agent-pages.css";

const FALLBACK_BOOKINGS=[
  {pkg:"Premium Umrah",status:"active",count:4,bookings:[
    {id:"WC300",name:"Fazi Ahmed",phone:"9761107170",email:"faziahmed7170@gmail.com",travelers:3,docStatus:"Pending",bookStatus:"Pending",details:{travelers:[
      {sr:1,name:"Sybl Sybl Ahmed",mobile:"9761107170",email:"faziahmed7170@gmail.com",gender:"Male",passport:"Pax NO13504040503",visa:"Pending",docStatus:"Pending",dob:"1990-05-12",nationality:"Indian",passExpiry:"2030-01-15",docs:[{name:"Passport_scan.pdf",size:"1.2 MB"},{name:"Aadhaar_front.jpg",size:"340 KB"}]},
      {sr:2,name:"Mahir Mahapule",mobile:"8805627705",email:"mahirmahapule213@gmail.com",gender:"Male",passport:"",visa:"Commenced",docStatus:"Pending",dob:"1988-11-22",nationality:"Indian",passExpiry:"",docs:[]},
      {sr:3,name:"Yasin Amani",mobile:"9814625788",email:"",gender:"Male",passport:"",visa:"",docStatus:"Pending",dob:"",nationality:"Indian",passExpiry:"",docs:[{name:"Medical_cert.pdf",size:"890 KB"}]}
    ],timeline:2,total:95000,date:"2026-03-15"}},
    {id:"WC301",name:"Noor Ahmed",phone:"9823456789",email:"noor@gmail.com",travelers:1,docStatus:"Verified",bookStatus:"Confirmed",details:{travelers:[{sr:1,name:"Noor Ahmed",mobile:"9823456789",email:"noor@gmail.com",gender:"Male",passport:"J1234567",visa:"Approved",docStatus:"Verified",dob:"1985-03-10",nationality:"Indian",passExpiry:"2031-06-20",docs:[{name:"Passport.pdf",size:"2.1 MB"},{name:"Visa_approval.pdf",size:"560 KB"}]}],timeline:4,total:95000,date:"2026-02-28"}},
    {id:"WC302",name:"Sara Khan",phone:"8765432109",email:"sara.k@email.com",travelers:2,docStatus:"Uploaded",bookStatus:"Docs Submitted",details:{travelers:[{sr:1,name:"Sara Khan",mobile:"8765432109",email:"sara.k@email.com",gender:"Female",passport:"K9876543",visa:"Processing",docStatus:"Uploaded",dob:"1992-07-18",nationality:"Indian",passExpiry:"2029-12-01",docs:[{name:"Passport_sara.pdf",size:"1.8 MB"}]},{sr:2,name:"Imran Khan",mobile:"8765432100",email:"imran@email.com",gender:"Male",passport:"K9876544",visa:"Processing",docStatus:"Uploaded",dob:"1990-01-05",nationality:"Indian",passExpiry:"2029-12-01",docs:[{name:"Passport_imran.pdf",size:"1.6 MB"}]}],timeline:3,total:190000,date:"2026-03-01"}},
    {id:"WC303",name:"Ali Raza",phone:"7654321098",email:"ali.r@email.com",travelers:1,docStatus:"Pending",bookStatus:"Pending",details:{travelers:[{sr:1,name:"Ali Raza",mobile:"7654321098",email:"ali.r@email.com",gender:"Male",passport:"",visa:"Pending",docStatus:"Pending",dob:"1995-09-25",nationality:"Indian",passExpiry:"",docs:[]}],timeline:1,total:95000,date:"2026-03-20"}}
  ]},
  {pkg:"Golden Umrah Packages",status:"active",count:2,bookings:[]},
  {pkg:"Express Umrah",status:"active",count:0,bookings:[]},
];

const TL_STEPS=["Booked","Docs Submitted","Docs Verified","Confirmed","Completed"];


function Drawer({data,onClose}){
  if(!data)return null;
  const {travelers,timeline,total,date}=data;
  return(<>
    <div className="bd-ov" onClick={onClose}/>
    <div className="bd-dr">
      <div className="bd-head"><h3 style={{fontSize:18,fontWeight:600,color:"var(--g900)"}}>Booking details</h3><button onClick={onClose} className="u-btn u-btn-t" style={{padding:4}}><UiIcons.X size={20}/></button></div>
      <div className="bd-body">
        <div className="u-sec">Summary</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
          <div><div style={{fontSize:12,color:"var(--g500)",marginBottom:2}}>Booking date</div><div style={{fontSize:14,fontWeight:600,color:"var(--g900)"}}>{date}</div></div>
          <div><div style={{fontSize:12,color:"var(--g500)",marginBottom:2}}>Total amount</div><div style={{fontSize:14,fontWeight:600,color:"var(--g900)"}}>{formatPrice(total)}</div></div>
        </div>
        <div className="u-sec">Timeline</div>
        <div className="bd-tl">{TL_STEPS.map((s,i)=><div key={i} className="bd-tl-s"><div className={`bd-tl-d ${i<timeline?"d":i===timeline?"c":"f"}`}>{i<timeline?"✓":i+1}</div><div className={`bd-tl-l ${i<=timeline?"on":""}`}>{s}</div>{i<4&&<div className={`bd-tl-ln ${i<timeline?"d":""}`}/>}</div>)}</div>
        <div className="u-sec" style={{marginTop:24}}>Travelers ({travelers.length})</div>
        {travelers.map((t,i)=><div key={i} className="bd-trav">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><div style={{fontWeight:600,fontSize:14,color:"var(--g900)"}}>{t.name}</div><StatusBadge status={t.docStatus}/></div>
          <div className="bd-grid">
            {[["Gender",t.gender],["DOB",t.dob],["Nationality",t.nationality],["Passport",t.passport],["Passport expiry",t.passExpiry],["Visa",t.visa],["Mobile",t.mobile],["Email",t.email]].map(([k,v])=><div key={k}><span className="bd-k">{k}</span><span className="bd-v">{v||"—"}</span></div>)}
          </div>
          {t.docs.length>0&&<div style={{marginTop:12}}><div style={{fontSize:13,fontWeight:600,color:"var(--g700)",marginBottom:8}}>Attachments</div>{t.docs.map((d,j)=><div key={j} className="bd-doc"><div style={{display:"flex",alignItems:"center",gap:8}}><UiIcons.Doc size={16}/><span style={{fontWeight:500}}>{d.name}</span><span style={{color:"var(--g400)",fontSize:12}}>({d.size})</span></div><div style={{display:"flex",gap:6}}><button className="u-btn u-btn-s u-btn-sm">Preview</button><button className="u-btn u-btn-p u-btn-sm"><UiIcons.DlLoad size={14}/>Download</button></div></div>)}</div>}
        </div>)}
      </div>
    </div>
  </>);
}

export default function BookingsManagement(){
  const { user } = useAuth();
  const [expanded,setExpanded]=useState({0:true});
  const [drawer,setDrawer]=useState(null);
  const tog=i=>setExpanded(p=>({...p,[i]:!p[i]}));

  const { data: agentData } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  const { data: agentPackages } = useQuery({
    queryKey: ["agent-packages", agentData?.agentId],
    queryFn: () => getPackagesByAgent(agentData!.agentId),
    enabled: !!agentData?.agentId,
  });

  const { data: apiBookings } = useQuery({
    queryKey: ["agent-bookings", user?.userId],
    queryFn: () => getBookingsByUser(user!.userId),
    enabled: !!user?.userId,
  });

  const bookingsData = apiBookings && agentPackages
    ? agentPackages.map(pkg => ({
        pkg: pkg.packageName,
        status: pkg.status || "active",
        count: apiBookings.filter(b => b.packageId === pkg.packageId).length,
        bookings: apiBookings.filter(b => b.packageId === pkg.packageId).map(b => ({
          id: `WC${b.bookingId}`,
          name: "Customer",
          phone: "",
          email: "",
          travelers: b.travelerCount,
          docStatus: "Pending",
          bookStatus: b.bookingStatus || "Pending",
          details: { travelers: [], timeline: 1, total: b.totalAmt, date: b.createdAt || "" }
        }))
      }))
    : FALLBACK_BOOKINGS;

  return(<>
    <div className="u-ph"><div><div className="u-pt">Bookings</div><div className="u-ps">Track and manage your pilgrimage bookings.</div></div></div>

    {bookingsData.map((pkg,pi)=>(
      <div className="bm-acc" key={pi}>
        <div className="bm-acc-h" onClick={()=>tog(pi)}>
          <div className="bm-acc-h-l"><span>{pkg.pkg}</span><StatusBadge status={pkg.status==="active"?"Active":"Inactive"}/></div>
          <div className="bm-acc-h-r"><span>{pkg.count} bookings</span><span className={`bm-arrow ${expanded[pi]?"open":""}`}><UiIcons.ChevD size={16}/></span></div>
        </div>
        {expanded[pi]&&pkg.bookings.length>0&&(
          <div className="bm-acc-body">
            <table className="u-tbl">
              <thead><tr><th>Booking ID</th><th>Customer</th><th>Phone</th><th>Email</th><th>Travelers</th><th>Doc status</th><th>Booking status</th><th>Actions</th></tr></thead>
              <tbody>{pkg.bookings.map(b=>(
                <tr key={b.id}>
                  <td style={{fontWeight:600,color:"var(--g900)"}}>{b.id}</td><td style={{fontWeight:500,color:"var(--g700)"}}>{b.name}</td><td>{b.phone}</td><td style={{fontSize:13}}>{b.email}</td><td style={{textAlign:"center"}}>{b.travelers}</td>
                  <td><StatusBadge status={b.docStatus}/></td><td><StatusBadge status={b.bookStatus}/></td>
                  <td><button className="u-btn u-btn-p u-btn-sm" onClick={()=>setDrawer(b.details)}>View details</button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {expanded[pi]&&pkg.bookings.length===0&&<div style={{padding:28,textAlign:"center",color:"var(--g400)",fontSize:14,borderTop:"1px solid var(--g200)"}}>No bookings yet</div>}
      </div>
    ))}

    <Drawer data={drawer} onClose={()=>setDrawer(null)}/>
  </>);
}
