import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { UiIcons } from "./AgentLayout";
import { useFormState } from "../../hooks/useFormState";
import { useAuth } from "../../context/AuthContext";
import { getAgentByUser } from "../../services/agent.service";
import api from "../../lib/api";
import "../../styles/agent-pages.css";

const BLANK_ACCOUNT = {holder:"",accNo:"",confirm:"",bank:"",ifsc:"",branch:"",type:"Savings / Current"};

export default function BankAccounts(){
  const { user } = useAuth();
  const [accs,setAccs]=useState<Array<typeof BLANK_ACCOUNT & {id:number}>>([]);
  const [f,s,setF]=useFormState(BLANK_ACCOUNT);

  const { data: agentData } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  const addMutation = useMutation({
    mutationFn: async (data: typeof BLANK_ACCOUNT) => {
      const res = await api.post("/bank-accounts", {
        agentId: agentData?.agentId,
        bankName: data.bank,
        accountNumber: data.accNo,
        ifscCode: data.ifsc,
        branchName: data.branch,
        accountHolderName: data.holder,
        accountType: data.type,
      });
      return res.data;
    },
    onSuccess: (result) => {
      setAccs(p => [...p, { ...f, id: result.bankAccountId || Date.now() }]);
      setF(BLANK_ACCOUNT);
      toast.success("Bank account added");
    },
    onError: () => {
      toast.error("Failed to add account");
    },
  });

  const add = () => {
    if (!f.holder || !f.accNo) return;
    addMutation.mutate(f);
  };

  return(<>
    <div className="u-ph"><div><div className="u-pt">Bank accounts</div><div className="u-ps">Add your bank account details securely.</div></div></div>

    <div className="ba-card">
      <div className="u-sec">Account details</div>
      <div className="u-fr c2"><div><label className="u-lb">Account holder name <span className="rq">*</span></label><input className="u-in" placeholder="Full name" value={f.holder} onChange={s("holder")}/></div><div><label className="u-lb">Account number <span className="rq">*</span></label><input className="u-in" placeholder="Account number" value={f.accNo} onChange={s("accNo")}/></div></div>
      <div className="u-fr c2"><div><label className="u-lb">Confirm account no.</label><input className="u-in" placeholder="Re-enter" value={f.confirm} onChange={s("confirm")}/></div><div><label className="u-lb">Bank name</label><input className="u-in" placeholder="Bank name" value={f.bank} onChange={s("bank")}/></div></div>
      <div className="u-fr c2"><div><label className="u-lb">IFSC code <span className="rq">*</span></label><input className="u-in" placeholder="IFSC code" value={f.ifsc} onChange={s("ifsc")}/></div><div><label className="u-lb">Branch name</label><input className="u-in" placeholder="Branch" value={f.branch} onChange={s("branch")}/></div></div>
      <div className="u-fr c2"><div><label className="u-lb">Account type</label><select className="u-sl" value={f.type} onChange={s("type")}><option>Savings / Current</option><option>Savings</option><option>Current</option></select></div><div style={{display:"flex",alignItems:"flex-end",paddingBottom:2}}><span className="u-bdg u-bdg-ok"><span className="u-bdg-dot"/>Active</span></div></div>
      <button className="u-btn u-btn-p u-btn-md" style={{marginTop:8}} onClick={add} disabled={addMutation.isPending}>
        {addMutation.isPending ? "Adding..." : "Add account"}
      </button>
    </div>

    <div className="u-sec">Saved accounts</div>
    {accs.length===0?(
      <div className="u-card u-card-pad"><div className="u-empty"><UiIcons.Bank size={32}/><div className="u-empty-t">No bank accounts</div><div>Add a bank account above to get started.</div></div></div>
    ):(
      accs.map(a=>(
        <div className="ba-item" key={a.id}>
          <div><div className="ba-name">{a.holder}</div><div className="ba-det">A/C: {a.accNo} · {a.bank} · IFSC: {a.ifsc} · Branch: {a.branch}</div></div>
          <div style={{display:"flex",gap:8}}>
            <button className="u-btn u-btn-s u-btn-sm"><UiIcons.Edit size={14}/>Edit</button>
            <button className="u-btn u-btn-d u-btn-sm" onClick={()=>setAccs(p=>p.filter(x=>x.id!==a.id))}><UiIcons.Trash size={14}/>Delete</button>
          </div>
        </div>
      ))
    )}
  </>);
}
