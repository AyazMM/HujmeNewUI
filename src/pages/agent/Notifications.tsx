import { useState } from "react";
import { UiIcons } from "./AgentLayout";
import "../../styles/agent-pages.css";

const MOCK=[
  {id:1,dir:"in",from:"Fazi Ahmed",email:"faziahmed7170@gmail.com",subject:"Document clarification needed",msg:"Hi, I uploaded my passport scan but the system shows 'Pending'. Could you verify if the quality is acceptable? I can re-upload if needed.",time:"2 hours ago",read:false,booking:"WC300",replies:[
    {dir:"out",msg:"Hi Fazi, I've checked the scan — the resolution is a bit low. Can you please re-upload with a higher resolution scan? 300 DPI minimum.",time:"1 hour ago"},
  ]},
  {id:2,dir:"in",from:"Sara Khan",email:"sara.k@email.com",subject:"Room preference question",msg:"Can we get adjoining rooms for both travelers? Also, do you offer Haram-view rooms for an upgrade?",time:"5 hours ago",read:false,booking:"WC302",replies:[]},
  {id:3,dir:"out",from:"You",to:"Noor Ahmed",email:"noor@gmail.com",subject:"Booking confirmed",msg:"Dear Noor, your booking WC301 for Premium Umrah has been confirmed. All documents are verified. You will receive your e-ticket 7 days before departure.",time:"1 day ago",read:true,booking:"WC301",replies:[]},
  {id:4,dir:"in",from:"Ali Raza",email:"ali.r@email.com",subject:"Payment receipt request",msg:"Could you please share the payment receipt for my deposit? I need it for my records.",time:"2 days ago",read:true,booking:"WC303",replies:[
    {dir:"out",msg:"Hi Ali, I've generated the receipt and attached it to your booking. You can also download it from your dashboard under Payments & Receipts.",time:"2 days ago"},
    {dir:"in",msg:"Thank you, I found it!",time:"1 day ago"},
  ]},
  {id:5,dir:"out",from:"You",to:"All Travelers — Premium Umrah",subject:"Itinerary update",msg:"Dear travelers, please note that the Madinah hotel check-in time has been updated to 2:00 PM instead of 12:00 PM. The bus from Jeddah airport will depart at 10:00 AM.",time:"3 days ago",read:true,booking:"",replies:[]},
];

export default function Notifications(){
  const [tab,setTab]=useState("all");
  const [notifs,setNotifs]=useState(MOCK);
  const [expanded,setExpanded]=useState(null);
  const [reply,setReply]=useState("");
  const [compose,setCompose]=useState(false);
  const [cForm,setCForm]=useState({to:"",subject:"",msg:""});

  const filtered=tab==="all"?notifs:tab==="received"?notifs.filter(n=>n.dir==="in"):notifs.filter(n=>n.dir==="out");
  const unread=notifs.filter(n=>!n.read).length;

  const markRead=id=>setNotifs(p=>p.map(n=>n.id===id?{...n,read:true}:n));
  const markAllRead=()=>setNotifs(p=>p.map(n=>({...n,read:true})));

  const sendReply=(id)=>{
    if(!reply.trim())return;
    setNotifs(p=>p.map(n=>n.id===id?{...n,replies:[...n.replies,{dir:"out",msg:reply.trim(),time:"Just now"}]}:n));
    setReply("");
  };

  const sendCompose=()=>{
    if(!cForm.to||!cForm.msg)return;
    setNotifs(p=>[{id:Date.now(),dir:"out",from:"You",to:cForm.to,email:"",subject:cForm.subject||"No subject",msg:cForm.msg,time:"Just now",read:true,booking:"",replies:[]},...p]);
    setCForm({to:"",subject:"",msg:""});setCompose(false);
  };

  return(<>
    <div className="u-ph">
      <div>
        <div className="u-pt">Notifications {unread>0&&<span className="u-bdg u-bdg-gold" style={{marginLeft:6}}>{unread} new</span>}</div>
        <div className="u-ps">Communicate with customers and track updates.</div>
      </div>
      <div style={{display:"flex",gap:8}}>
        <button className="u-btn u-btn-s u-btn-md" onClick={markAllRead}><UiIcons.Check size={15}/>Mark all read</button>
        <button className="u-btn u-btn-gold u-btn-md" onClick={()=>setCompose(true)}><UiIcons.Send size={15}/>Send notification</button>
      </div>
    </div>

    <div className="nt-tabs">
      {[["all","All"],["received","Received"],["sent","Sent"]].map(([k,l])=>(
        <button key={k} className={`nt-tab ${tab===k?"on":""}`} onClick={()=>setTab(k)}>{l}</button>
      ))}
    </div>

    <div className="nt-list">
      {filtered.map(n=>(
        <div key={n.id} className={`nt-item ${!n.read?"unread":""}`}>
          <div className="nt-head" onClick={()=>{setExpanded(expanded===n.id?null:n.id);markRead(n.id)}}>
            <div className={`nt-av ${n.dir}`}>{n.dir==="in"?n.from[0]:n.to?n.to[0]:"Y"}</div>
            <div className="nt-info">
              <div className="nt-from">{n.dir==="in"?n.from:`To: ${n.to||""}`}{n.booking&&<span className="u-bdg u-bdg-gray">{n.booking}</span>}</div>
              <div className="nt-subj">{n.subject}</div>
            </div>
            <span className="nt-time">{n.time}</span>
            {!n.read&&<span className="nt-dot"/>}
          </div>

          {expanded===n.id&&(
            <div className="nt-body">
              <div className="nt-msg">{n.msg}</div>
              {n.replies.length>0&&<div className="nt-thread">
                {n.replies.map((r,i)=>(
                  <div key={i}>
                    <div className={`nt-reply-bubble ${r.dir}`}>{r.msg}</div>
                    <div className="nt-reply-time" style={{textAlign:r.dir==="out"?"right":"left"}}>{r.time}</div>
                  </div>
                ))}
              </div>}
              <div className="nt-reply-input">
                <input placeholder="Type a reply..." value={reply} onChange={e=>setReply(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendReply(n.id)}/>
                <button className="u-btn u-btn-p u-btn-sm" onClick={()=>sendReply(n.id)}><UiIcons.Send size={14}/></button>
              </div>
            </div>
          )}
        </div>
      ))}
      {filtered.length===0&&<div className="u-card u-card-pad"><div className="u-empty"><UiIcons.Bell size={28}/><div className="u-empty-t">No notifications</div><div>You're all caught up.</div></div></div>}
    </div>

    {/* Compose modal */}
    {compose&&<div className="nt-modal-bg" onClick={()=>setCompose(false)}>
      <div className="nt-modal" onClick={e=>e.stopPropagation()}>
        <div className="nt-modal-h"><h3>Send notification</h3><button className="u-btn u-btn-t" onClick={()=>setCompose(false)}><UiIcons.X size={18}/></button></div>
        <div className="nt-modal-body">
          <div className="u-fr"><div><label className="u-lb">To (customer name or booking ID)</label><input className="u-in" placeholder="e.g. Fazi Ahmed or WC300" value={cForm.to} onChange={e=>setCForm(p=>({...p,to:e.target.value}))}/></div></div>
          <div className="u-fr"><div><label className="u-lb">Subject</label><input className="u-in" placeholder="Subject" value={cForm.subject} onChange={e=>setCForm(p=>({...p,subject:e.target.value}))}/></div></div>
          <div className="u-fr"><div><label className="u-lb">Message</label><textarea className="u-ta" placeholder="Type your message..." value={cForm.msg} onChange={e=>setCForm(p=>({...p,msg:e.target.value}))} rows={4}/></div></div>
        </div>
        <div className="nt-modal-foot">
          <button className="u-btn u-btn-s u-btn-md" onClick={()=>setCompose(false)}>Cancel</button>
          <button className="u-btn u-btn-gold u-btn-md" onClick={sendCompose}><UiIcons.Send size={14}/>Send</button>
        </div>
      </div>
    </div>}
  </>);
}
