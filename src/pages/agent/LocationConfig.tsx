import { useState } from "react";
import { UiIcons } from "./AgentLayout";
import "../../styles/agent-pages.css";

const INIT={
  countries:[{id:1,name:"India",code:"IN"},{id:2,name:"Pakistan",code:"PK"},{id:3,name:"Saudi Arabia",code:"SA"}],
  states:[
    {id:1,cid:1,name:"Maharashtra",code:"MH"},{id:2,cid:1,name:"Delhi",code:"DL"},{id:3,cid:1,name:"Gujarat",code:"GJ"},
    {id:4,cid:1,name:"Karnataka",code:"KA"},{id:5,cid:1,name:"Tamil Nadu",code:"TN"},{id:6,cid:1,name:"Telangana",code:"TS"},
    {id:7,cid:1,name:"Uttar Pradesh",code:"UP"},{id:8,cid:1,name:"Kerala",code:"KL"},{id:9,cid:1,name:"Rajasthan",code:"RJ"},
    {id:10,cid:2,name:"Punjab",code:"PB"},{id:11,cid:2,name:"Sindh",code:"SD"},
    {id:12,cid:3,name:"Makkah",code:"MK"},{id:13,cid:3,name:"Madinah",code:"MD"},
  ],
  cities:[
    {id:1,sid:1,name:"Mumbai"},{id:2,sid:1,name:"Pune"},{id:3,sid:1,name:"Nagpur"},{id:4,sid:1,name:"Aurangabad"},
    {id:5,sid:2,name:"New Delhi"},{id:6,sid:2,name:"Noida"},
    {id:7,sid:3,name:"Ahmedabad"},{id:8,sid:3,name:"Surat"},{id:9,sid:3,name:"Vadodara"},
    {id:10,sid:4,name:"Bengaluru"},{id:11,sid:4,name:"Mysuru"},
    {id:12,sid:5,name:"Chennai"},{id:13,sid:5,name:"Coimbatore"},
    {id:14,sid:6,name:"Hyderabad"},{id:15,sid:7,name:"Lucknow"},{id:16,sid:7,name:"Varanasi"},
    {id:17,sid:10,name:"Lahore"},{id:18,sid:10,name:"Rawalpindi"},
    {id:19,sid:12,name:"Mecca"},{id:20,sid:13,name:"Medina"},
  ],
};

export default function LocationConfig(){
  const [data,setData]=useState(INIT);
  const [expC,setExpC]=useState({});
  const [expS,setExpS]=useState({});
  const [search,setSearch]=useState("");
  const [addRow,setAddRow]=useState(null); // {type:"country"} | {type:"state",cid} | {type:"city",sid}
  const [addVal,setAddVal]=useState("");

  const togC=id=>setExpC(p=>({...p,[id]:!p[id]}));
  const togS=id=>setExpS(p=>({...p,[id]:!p[id]}));

  const handleAdd=()=>{
    if(!addVal.trim()||!addRow)return;
    const v=addVal.trim();
    if(addRow.type==="country") setData(d=>({...d,countries:[...d.countries,{id:Date.now(),name:v,code:v.substring(0,2).toUpperCase()}]}));
    if(addRow.type==="state") setData(d=>({...d,states:[...d.states,{id:Date.now(),cid:addRow.cid,name:v,code:v.substring(0,2).toUpperCase()}]}));
    if(addRow.type==="city") setData(d=>({...d,cities:[...d.cities,{id:Date.now(),sid:addRow.sid,name:v}]}));
    setAddVal("");setAddRow(null);
  };

  const delCountry=id=>setData(d=>{const sids=d.states.filter(s=>s.cid===id).map(s=>s.id);return{...d,countries:d.countries.filter(c=>c.id!==id),states:d.states.filter(s=>s.cid!==id),cities:d.cities.filter(c=>!sids.includes(c.sid))}});
  const delState=id=>setData(d=>({...d,states:d.states.filter(s=>s.id!==id),cities:d.cities.filter(c=>c.sid!==id)}));
  const delCity=id=>setData(d=>({...d,cities:d.cities.filter(c=>c.id!==id)}));

  const q=search.toLowerCase();
  const filtered=q?data.countries.filter(c=>{
    if(c.name.toLowerCase().includes(q))return true;
    const sts=data.states.filter(s=>s.cid===c.id);
    if(sts.some(s=>s.name.toLowerCase().includes(q)))return true;
    return sts.some(s=>data.cities.filter(ci=>ci.sid===s.id).some(ci=>ci.name.toLowerCase().includes(q)));
  }):data.countries;

  return(<>
    <div className="u-ph"><div><div className="u-pt">Location configuration</div><div className="u-ps">Manage the Country → State → City dropdown hierarchy.</div></div>
      <button className="u-btn u-btn-p u-btn-md" onClick={()=>{setAddRow({type:"country"});setAddVal("")}}><UiIcons.Plus size={15}/>Add country</button>
    </div>

    <div className="lc-card">
      <div className="lc-search"><UiIcons.Search size={16} stroke="#98A2B3"/><input placeholder="Search countries, states, or cities..." value={search} onChange={e=>setSearch(e.target.value)}/></div>

      <table className="lc-tbl">
        <thead><tr><th>Country</th><th>State</th><th>City</th><th style={{width:120,textAlign:"right"}}>Actions</th></tr></thead>
        <tbody>
          {addRow?.type==="country"&&<tr><td colSpan={4}><div className="lc-add-row" style={{paddingLeft:16}}><input placeholder="Country name" value={addVal} onChange={e=>setAddVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleAdd()} autoFocus/><button className="u-btn u-btn-p u-btn-sm" onClick={handleAdd}>Add</button><button className="u-btn u-btn-t" onClick={()=>setAddRow(null)}><UiIcons.X size={14}/></button></div></td></tr>}

          {filtered.map(c=>{
            const sts=data.states.filter(s=>s.cid===c.id);
            const cOpen=expC[c.id]||(q&&sts.length>0);
            return(<>
              {/* Country row */}
              <tr key={`c-${c.id}`}><td colSpan={3}><div className="lc-row">
                <button className={`lc-toggle ${cOpen?"open":""}`} onClick={()=>togC(c.id)}><UiIcons.ChevR size={14}/></button>
                <span className="lc-row-name" style={{fontWeight:600}}>{c.name} <span className="lc-row-code">{c.code}</span></span>
                <span style={{fontSize:11,color:"var(--g400)",marginRight:8}}>{sts.length} states</span>
              </div></td><td><div className="lc-row" style={{justifyContent:"flex-end"}}>
                <button className="lc-add-btn" onClick={()=>{setAddRow({type:"state",cid:c.id});setAddVal("");setExpC(p=>({...p,[c.id]:true}))}}><UiIcons.Plus size={12}/>State</button>
                <div className="lc-row-acts"><button className="lc-act-btn" onClick={()=>delCountry(c.id)}><UiIcons.Trash size={14}/></button></div>
              </div></td></tr>

              {/* States under this country */}
              {cOpen&&<>
                {addRow?.type==="state"&&addRow.cid===c.id&&<tr><td colSpan={4}><div className="lc-add-row" style={{paddingLeft:40}}><input placeholder="State name" value={addVal} onChange={e=>setAddVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleAdd()} autoFocus/><button className="u-btn u-btn-p u-btn-sm" onClick={handleAdd}>Add</button><button className="u-btn u-btn-t" onClick={()=>setAddRow(null)}><UiIcons.X size={14}/></button></div></td></tr>}

                {sts.map(st=>{
                  const cits=data.cities.filter(ci=>ci.sid===st.id);
                  const sOpen=expS[st.id]||(q&&cits.length>0);
                  return(<>
                    {/* State row */}
                    <tr key={`s-${st.id}`}><td><div className="lc-row" style={{paddingLeft:32,color:"var(--g400)",fontSize:12}}/></td><td colSpan={1}><div className="lc-row">
                      <button className={`lc-toggle ${sOpen?"open":""}`} onClick={()=>togS(st.id)}><UiIcons.ChevR size={14}/></button>
                      <span className="lc-row-name">{st.name} <span className="lc-row-code">{st.code}</span></span>
                      <span style={{fontSize:11,color:"var(--g400)",marginRight:8}}>{cits.length}</span>
                    </div></td><td/><td><div className="lc-row" style={{justifyContent:"flex-end"}}>
                      <button className="lc-add-btn" onClick={()=>{setAddRow({type:"city",sid:st.id});setAddVal("");setExpS(p=>({...p,[st.id]:true}))}}><UiIcons.Plus size={12}/>City</button>
                      <div className="lc-row-acts"><button className="lc-act-btn" onClick={()=>delState(st.id)}><UiIcons.Trash size={14}/></button></div>
                    </div></td></tr>

                    {/* Cities under this state */}
                    {sOpen&&<>
                      {addRow?.type==="city"&&addRow.sid===st.id&&<tr><td colSpan={4}><div className="lc-add-row" style={{paddingLeft:80}}><input placeholder="City name" value={addVal} onChange={e=>setAddVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleAdd()} autoFocus/><button className="u-btn u-btn-p u-btn-sm" onClick={handleAdd}>Add</button><button className="u-btn u-btn-t" onClick={()=>setAddRow(null)}><UiIcons.X size={14}/></button></div></td></tr>}
                      {cits.map(ci=>(
                        <tr key={`ci-${ci.id}`}><td/><td/><td><div className="lc-row"><span className="lc-row-name" style={{color:"var(--g600)"}}>{ci.name}</span></div></td><td><div className="lc-row" style={{justifyContent:"flex-end"}}><div className="lc-row-acts"><button className="lc-act-btn" onClick={()=>delCity(ci.id)}><UiIcons.Trash size={14}/></button></div></div></td></tr>
                      ))}
                    </>}
                  </>);
                })}
              </>}
            </>);
          })}
        </tbody>
      </table>
      {filtered.length===0&&<div className="u-empty"><div className="u-empty-t">No results</div><div>Try a different search term.</div></div>}
    </div>
  </>);
}
