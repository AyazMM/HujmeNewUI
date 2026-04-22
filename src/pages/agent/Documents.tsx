import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { UiIcons } from "./AgentLayout";
import { useAuth } from "../../context/AuthContext";
import { getAgentByUser } from "../../services/agent.service";
import api from "../../lib/api";
import "../../styles/agent-pages.css";

/** Required / expected document types for agent verification. */
const DOCS=[
  {id:1,title:"Agent Aadhaar Card",desc:"Government-issued identity card for agent verification.",req:true,file:null as string|null,documentType:"AADHAAR"},
  {id:2,title:"Business PAN Card",desc:"Permanent Account Number for business identification.",req:true,file:null as string|null,documentType:"PAN"},
  {id:3,title:"Business Licence",desc:"Licence authorizing business operations.",req:true,file:null as string|null,documentType:"BUSINESS_LICENCE"},
  {id:4,title:"IATA Certificate",desc:"International Air Transport Association certification.",req:true,file:null as string|null,documentType:"IATA"},
  {id:5,title:"GST Certificate",desc:"Goods and Services Tax registration certificate.",req:false,file:null as string|null,documentType:"GST"},
  {id:6,title:"Agency Logo",desc:"High-resolution logo for your agency profile.",req:false,file:null as string|null,documentType:"LOGO"},
];

export default function Documents(){
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: agentData } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  const agentId = agentData?.agentId;

  // Fetch already-uploaded agent documents from the API
  const { data: apiDocs } = useQuery({
    queryKey: ["agent-docs", agentId],
    queryFn: () => api.get("/agent-documents/byAgent/" + agentId).then(r => r.data),
    enabled: !!agentId,
  });

  // Upload mutation — posts FormData to /documents/upload
  // TODO: Wire to a real <input type="file"> ref for production use
  const _uploadMutation = useMutation({
    mutationFn: (formData: FormData) =>
      api.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    onSuccess: () => {
      toast.success("Document uploaded");
      queryClient.invalidateQueries({ queryKey: ["agent-docs", agentId] });
    },
    onError: () => {
      toast.error("Upload failed");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (documentId: number) => api.delete("/agent-documents/" + documentId),
    onSuccess: () => {
      toast.success("Document removed");
      queryClient.invalidateQueries({ queryKey: ["agent-docs", agentId] });
    },
    onError: () => {
      toast.error("Delete failed");
    },
  });

  // Merge API documents with the DOCS definitions.
  // If the API has returned documents, mark matching entries as uploaded.
  const mergedDocs = DOCS.map(def => {
    const uploaded = Array.isArray(apiDocs)
      ? apiDocs.find((d: { documentType?: string }) => d.documentType === def.documentType)
      : undefined;
    return {
      ...def,
      file: uploaded ? (uploaded.fileName ?? uploaded.documentType) : def.file,
      apiDocId: uploaded?.documentId as number | undefined,
    };
  });

  // Local state is only used for the click-to-simulate fallback when API data is unavailable
  const [localDocs, setLocalDocs] = useState(DOCS);

  // Use API-merged data when agent is loaded, otherwise fall back to local state
  const docs = agentId ? mergedDocs : localDocs;

  const uploaded = docs.filter(d => d.file).length;
  const total = docs.length;
  const pct = Math.round((uploaded / total) * 100);

  const handleFile = (doc: typeof mergedDocs[number]) => {
    if (agentId && user) {
      // TODO: Replace this simulated upload with a real <input type="file"> file picker.
      // A proper implementation would use a hidden file input ref, trigger a click,
      // then build FormData from the selected File object.
      const simulatedFileName = doc.title.replace(/ /g, "_") + ".pdf";
      const formData = new FormData();
      formData.append("userId", String(user.userId));
      formData.append("documentType", doc.documentType);
      // In a real implementation, formData.append("file", fileObject) would go here.
      // For now we just simulate the upload by calling the API (which will likely fail
      // without a real file, but the mutation wiring is in place).
      toast.success("Simulated: " + simulatedFileName);
      // Uncomment below to actually call the API once a real file input is wired up:
      // uploadMutation.mutate(formData);
    } else {
      // Fallback: local state simulation
      setLocalDocs(prev => prev.map(d => d.id === doc.id ? { ...d, file: doc.title.replace(/ /g, "_") + ".pdf" } : d));
    }
  };

  const handleDelete = (doc: typeof mergedDocs[number]) => {
    if (agentId && doc.apiDocId) {
      deleteMutation.mutate(doc.apiDocId);
    } else {
      // Fallback: local state simulation
      setLocalDocs(prev => prev.map(d => d.id === doc.id ? { ...d, file: null } : d));
    }
  };

  return(<>
    <div className="u-ph"><div><div className="u-pt">Documents</div><div className="u-ps">Upload and manage travel documents for your agency.</div></div></div>

    <div className="dc-prog">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div><div style={{fontSize:14,fontWeight:600,color:"var(--g900)"}}>Upload progress</div><div style={{fontSize:13,color:"var(--g500)",marginTop:4}}>{uploaded} of {total} documents uploaded</div></div>
        <span className="u-bdg u-bdg-brand"><span className="u-bdg-dot"/>{pct}%</span>
      </div>
      <div className="dc-prog-bar"><div className="dc-prog-fill" style={{width:pct+"%"}}/></div>
    </div>

    <div className="dc-grid">
      {docs.map(d=>(
        <div className="dc-card" key={d.id}>
          <div className="dc-card-t">{d.title}{d.req&&<span className="u-bdg u-bdg-err" style={{fontSize:11}}>Required</span>}</div>
          <div className="dc-card-d">{d.desc}</div>
          {!d.file?(
            <div className="dc-upload" onClick={()=>handleFile(d)}>
              <div className="dc-upload-icon"><UiIcons.Upload size={24}/></div>
              <div className="dc-upload-text">Click to upload or drag and drop</div>
              <button className="u-btn u-btn-s u-btn-sm" style={{margin:"0 auto"}}>Choose file</button>
            </div>
          ):(
            <div className="dc-uploaded">
              <span className="dc-uploaded-name"><UiIcons.Doc size={16}/>{d.file}</span>
              <button className="u-btn u-btn-t" style={{color:"var(--err500)",padding:4}} onClick={()=>handleDelete(d)}><UiIcons.Trash size={16}/></button>
            </div>
          )}
        </div>
      ))}
    </div>
  </>);
}
