import { useState } from "react";
import { motion } from "motion/react";
import { Megaphone, Plus, Search, Edit, Trash2, AlertCircle, RefreshCw, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useApi } from "../hooks/useApi";
import { campaignApi } from "../api";
import type { Campaign } from "../api";
import { DeleteConfirmDialog } from "./shared/DeleteConfirmDialog";

function CampaignModal({item,onClose,onSaved}:{item:Campaign|null;onClose:()=>void;onSaved:()=>void}) {
  const isEdit=!!item;
  const defaultItem = { name: "", category: "Health Camp", description: "", startDate: new Date().toISOString().split('T')[0], endDate: new Date().toISOString().split('T')[0], target: 0, enrolled: 0, budget: 0, spent: 0, status: "Active" };
  const [form,setForm]=useState<Record<string,any>>(item?{...item}:defaultItem);
  const [saving,setSaving]=useState(false);const [error,setError]=useState("");
  const set = (k: string) => (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
) =>
  setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const NUM=["fee","amount","quantity","units","baseSalary","bonus","deductions","charges","fare","distanceKm","durationMin","target","enrolled","budget","spent","stockQuantity","reorderLevel","unitPrice","sellingPrice","month","year","consultations","unitsNeeded","totalDonations","age","capacity","floor","netSalary"];
  const DATE=["Date","At","validFrom","validTo","startDate","endDate"];
  const SKIP=["id","tenantId","createdAt","updatedAt","tenantStatus"];
  const submit=async(ev:React.FormEvent)=>{ev.preventDefault();setError("");setSaving(true);
    try{if(isEdit) await campaignApi.update(item!.id,form as any);else await campaignApi.create(form as any);onSaved();}
    catch(e:any){setError(e.message??"Save failed");}finally{setSaving(false);}};
  return(<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"><div className="bg-gradient-to-r from-pink-500 to-pink-600 p-5 rounded-t-3xl flex items-center justify-between sticky top-0"><h2 className="text-lg text-white font-semibold">{isEdit?"Edit Campaign":"Add Campaign"}</h2><button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button></div>
  <form onSubmit={submit} className="p-6 space-y-4">{error&&<div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
  <div className="grid grid-cols-2 gap-3">{Object.keys(form).filter(k=>!SKIP.includes(k)).map(k=>(<div key={k}><label className="block text-xs font-medium text-slate-600 mb-1 capitalize">{k.replace(/([A-Z])/g," ").trim()}</label><input type={NUM.some(n=>k.toLowerCase().includes(n.toLowerCase()))?"number":DATE.some(d=>k.includes(d))?"date":"text"} value={String(form[k]??"")} onChange={set(k)} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/40"/></div>))}</div>
  <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button><button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">{saving?<><Loader2 size={14} className="animate-spin"/>Saving...</>:(isEdit?"Update":"Add")}</button></div>
  </form></motion.div></div>);
}

export function CampaignManagement() {
  const [search,setSearch]=useState("");const [page,setPage]=useState(0);
  const [size,setSize]=useState(15);
  const [showAdd,setShowAdd]=useState(false);const [editItem,setEditItem]=useState<Campaign|null>(null);const [delItem,setDelItem]=useState<Campaign|null>(null);
  const {data,loading,error,refetch}=useApi(()=>campaignApi.getAll({page,size,search}),[page,search,size]);
  const items=(data?.content??[]) as any[];const total=data?.totalElements??0;const totalPgs=data?.totalPages??1;
  const label=(item:any)=>item?.name||item?.patientName||item?.doctorName||item?.vehicleNumber||item?.testName||item?.invoiceNumber||String(item?.id??"—");
  const sub=(item:any)=>item?.specialization||item?.category||item?.testType||item?.surgeryType||item?.type||item?.bloodGroup||"";
  return(<div className="p-6 lg:p-8 min-h-full">
    <motion.div className="flex items-center justify-between mb-8" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}>
      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg"><Megaphone size={24} className="text-white"/></div><div><h1 className="text-2xl font-bold text-slate-900">Campaign Management</h1><p className="text-slate-500 text-sm">{total} records</p></div></div>
      <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>setShowAdd(true)} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl shadow-lg font-medium"><Plus size={18}/>Add New</motion.button>
    </motion.div>
    <div className="flex gap-3 mb-6"><div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input type="text" placeholder="Search..." value={search} onChange={e=>{setSearch(e.target.value);setPage(0);}} className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/40 shadow-sm text-sm"/></div><div className="flex items-center gap-2"><label className="text-sm text-slate-500">Page size:</label><select value={size} onChange={e=>{setSize(Number(e.target.value)); setPage(0);}} className="px-3 py-2 border rounded-lg bg-white text-sm"><option value={10}>10</option><option value={15}>15</option><option value={20}>20</option><option value={50}>50</option></select></div><button onClick={refetch} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"><RefreshCw size={16} className="text-slate-500"/></button></div>
    {error&&<div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700"><AlertCircle size={16}/><span className="text-sm flex-1">{error}</span><button onClick={refetch} className="text-xs underline">Retry</button></div>}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {loading?[...Array(6)].map((_,i)=><div key={i} className="bg-white rounded-2xl p-5 animate-pulse border border-slate-100 h-40"/>)
      :items.length===0?<div className="col-span-3 text-center py-20 text-slate-400"><Megaphone size={48} className="mx-auto mb-4 opacity-30"/><p className="font-medium">No records found</p><p className="text-sm mt-1">Click Add New to get started</p></div>
      :items.map((item:any,i:number)=>(<motion.div key={item.id} layout initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-all">
        <div className="flex items-start justify-between mb-3"><div className="flex-1 min-w-0"><p className="font-semibold text-slate-900 text-sm truncate">{label(item)}</p><p className="text-xs text-slate-400 mt-0.5">{sub(item)}</p></div><span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 font-medium ml-2 flex-shrink-0">{item.domainStatus||item.status||"—"}</span></div>
        <div className="space-y-1.5 mb-4">{Object.entries(item).filter(([k])=>!["id","tenantId","createdAt","updatedAt","tenantStatus","status","domainStatus"].includes(k)&&typeof item[k]!=="object"&&item[k]!==null&&item[k]!=="").slice(0,4).map(([k,v])=>(<p key={k} className="text-xs text-slate-500"><span className="capitalize">{k.replace(/([A-Z])/g," ").trim()}</span>: <span className="text-slate-700 font-medium">{String(v)}</span></p>))}</div>
        <div className="flex gap-2 pt-3 border-t border-slate-100"><button onClick={()=>setEditItem(item)} className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 bg-amber-50 text-amber-700 rounded-xl hover:bg-amber-100 font-medium"><Edit size={12}/>Edit</button><button onClick={()=>setDelItem(item)} className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100"><Trash2 size={12}/></button></div>
      </motion.div>))}
    </div>
    {totalPgs>1&&<div className="flex items-center justify-center gap-3 mt-8"><button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50"><ChevronLeft size={16}/></button><span className="text-sm text-slate-500">Page {page+1} of {totalPgs}</span><button onClick={()=>setPage(p=>Math.min(totalPgs-1,p+1))} disabled={page>=totalPgs-1} className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50"><ChevronRight size={16}/></button></div>}
    {(showAdd||editItem)&&<CampaignModal item={editItem} onClose={()=>{setShowAdd(false);setEditItem(null);}} onSaved={()=>{setShowAdd(false);setEditItem(null);refetch();}}/>}
    {delItem&&<DeleteConfirmDialog title="Delete" message="Delete this record?" onConfirm={async()=>{await campaignApi.delete(delItem.id);setDelItem(null);refetch();}} onCancel={()=>setDelItem(null)}/>}
  </div>);
}
