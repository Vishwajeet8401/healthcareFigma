import { useState } from "react";
import { motion } from "motion/react";
import { Bed as BedIcon, Plus, Search, Edit, Trash2, AlertCircle, RefreshCw, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useApi } from "../hooks/useApi";
import { bedApi } from "../api";
import type { Bed } from "../api";
import { DeleteConfirmDialog } from "./shared/DeleteConfirmDialog";

const ST: Record<string,string> = {"Available":"bg-green-100 text-green-700","Occupied":"bg-blue-100 text-blue-700","Maintenance":"bg-amber-100 text-amber-700","Reserved":"bg-purple-100 text-purple-700"};

function BedModal({bed,onClose,onSaved}:{bed:Bed|null;onClose:()=>void;onSaved:()=>void}) {
  const isEdit=!!bed;
  const [form,setForm]=useState({bedNumber:bed?.bedNumber??"",ward:bed?.ward??"General Ward",floor:bed?.floor??1,type:bed?.type??"General Bed",domainStatus:bed?.domainStatus??"Available",patientName:bed?.patientName??"",charges:bed?.charges??0,notes:bed?.notes??""});
  const [saving,setSaving]=useState(false);const [error,setError]=useState("");
  const set=(k:keyof typeof form)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setForm(f=>({...f,[k]:e.target.type==="number"?Number(e.target.value):e.target.value}));
  const submit=async(ev:React.FormEvent)=>{ev.preventDefault();if(!form.bedNumber){setError("Bed number required");return;}setError("");setSaving(true);
    try{isEdit?await bedApi.update(bed!.id,form):await bedApi.create(form);onSaved();}catch(e:any){setError(e.message??"Save failed");}finally{setSaving(false);}};
  return(<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="bg-white rounded-3xl shadow-2xl w-full max-w-lg"><div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-5 rounded-t-3xl flex items-center justify-between"><h2 className="text-lg text-white font-semibold">{isEdit?"Edit Bed":"Add Bed"}</h2><button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button></div>
  <form onSubmit={submit} className="p-6 space-y-4">{error&&<div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
  <div className="grid grid-cols-2 gap-3">
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Bed Number *</label><input value={form.bedNumber} onChange={set("bedNumber")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40"/></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Ward</label><input value={form.ward} onChange={set("ward")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40"/></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Floor</label><input type="number" value={form.floor} onChange={set("floor")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40"/></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Type</label><select value={form.type} onChange={set("type")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40">{["General Bed","ICU Bed","Private Bed","Pediatric Bed","Maternity Bed"].map(t=><option key={t}>{t}</option>)}</select></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Status</label><select value={form.domainStatus} onChange={set("domainStatus")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40">{["Available","Occupied","Maintenance","Reserved"].map(s=><option key={s}>{s}</option>)}</select></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Charges/day ₹</label><input type="number" value={form.charges} onChange={set("charges")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40"/></div>
    {form.domainStatus==="Occupied"&&<div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Patient Name</label><input value={form.patientName} onChange={set("patientName")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40"/></div>}
    <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Notes</label><textarea value={form.notes} onChange={set("notes")} rows={2} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/40 resize-none"/></div>
  </div>
  <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button><button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">{saving?<><Loader2 size={14} className="animate-spin"/>Saving...</>:(isEdit?"Update":"Add Bed")}</button></div>
  </form></motion.div></div>);
}

export function BedManagement() {
  const [search,setSearch]=useState("");const [ward,setWard]=useState("");const [page,setPage]=useState(0);
  const [showAdd,setShowAdd]=useState(false);const [editBed,setEditBed]=useState<Bed|null>(null);const [delBed,setDelBed]=useState<Bed|null>(null);
  const {data,loading,error,refetch}=useApi(()=>bedApi.getAll({page,size:20,ward:ward||undefined}),[page,ward]);
  const {data:stats,refetch:refStats}=useApi(()=>bedApi.getStats(),[]);
  const beds=data?.content??[];const total=data?.totalElements??0;const totalPgs=data?.totalPages??1;
  const handleSaved=()=>{setShowAdd(false);setEditBed(null);refetch();refStats();};
  const wardGroups=Array.from(new Set(beds.map((b:any)=>b.ward))).filter(Boolean);
  return(<div className="p-6 lg:p-8 min-h-full">
    <motion.div className="flex items-center justify-between mb-8" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}>
      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg"><BedIcon size={24} className="text-white"/></div><div><h1 className="text-2xl font-bold text-slate-900">Bed Management</h1><p className="text-slate-500 text-sm">{total} beds · {stats?.available??0} available</p></div></div>
      <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>setShowAdd(true)} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl shadow-lg font-medium"><Plus size={18}/>Add Bed</motion.button>
    </motion.div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
      {[{label:"Total Beds",val:total,color:"bg-blue-500"},{label:"Available",val:stats?.available??0,color:"bg-green-500"},{label:"Occupied",val:(total-(stats?.available??0)),color:"bg-red-500"},{label:"Occupancy",val:total>0?`${Math.round(((total-(stats?.available??0))/total)*100)}%`:"0%",color:"bg-purple-500"}].map(s=>(
        <div key={s.label} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4"><div className={`w-8 h-8 ${s.color} rounded-xl flex items-center justify-center mb-2`}><BedIcon size={16} className="text-white"/></div><p className="text-2xl font-bold text-slate-900">{s.val}</p><p className="text-xs text-slate-500 mt-0.5">{s.label}</p></div>
      ))}
    </div>
    <div className="flex gap-3 mb-6">
      <div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input type="text" placeholder="Search beds..." value={search} onChange={e=>setSearch(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/40 shadow-sm text-sm"/></div>
      <select value={ward} onChange={e=>{setWard(e.target.value);setPage(0);}} className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none"><option value="">All Wards</option>{wardGroups.map((w:any)=><option key={w}>{w}</option>)}</select>
      <button onClick={refetch} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"><RefreshCw size={16} className="text-slate-500"/></button>
    </div>
    {error&&<div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700"><AlertCircle size={16}/><span className="text-sm flex-1">{error}</span><button onClick={refetch} className="text-xs underline">Retry</button></div>}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {loading?[...Array(8)].map((_,i)=><div key={i} className="bg-white rounded-2xl p-4 animate-pulse border border-slate-100 h-36"/>)
      :beds.filter((b:any)=>!search||b.bedNumber?.toLowerCase().includes(search.toLowerCase())||b.ward?.toLowerCase().includes(search.toLowerCase())).map((b:any,i:number)=>(
        <motion.div key={b.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 hover:shadow-md transition-all">
          <div className="flex items-start justify-between mb-2"><div><p className="font-bold text-slate-900">{b.bedNumber}</p><p className="text-xs text-slate-400">{b.ward} · Floor {b.floor}</p></div><span className={`text-xs font-medium px-2 py-1 rounded-full ${ST[b.domainStatus??b.status]??"bg-slate-100 text-slate-500"}`}>{b.domainStatus??b.status}</span></div>
          <p className="text-xs text-slate-600 mb-1">{b.type}</p>{b.patientName&&<p className="text-xs text-blue-600 font-medium mb-1">👤 {b.patientName}</p>}<p className="text-xs text-slate-500 mb-3">₹{b.charges}/day</p>
          <div className="flex gap-2 pt-2 border-t border-slate-100"><button onClick={()=>setEditBed(b)} className="flex-1 flex items-center justify-center gap-1 text-xs py-1.5 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 font-medium"><Edit size={11}/>Edit</button><button onClick={()=>setDelBed(b)} className="flex items-center justify-center px-2 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><Trash2 size={11}/></button></div>
        </motion.div>
      ))}
    </div>
    {totalPgs>1&&<div className="flex items-center justify-center gap-3 mt-8"><button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50"><ChevronLeft size={16}/></button><span className="text-sm text-slate-500">Page {page+1} of {totalPgs}</span><button onClick={()=>setPage(p=>Math.min(totalPgs-1,p+1))} disabled={page>=totalPgs-1} className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50"><ChevronRight size={16}/></button></div>}
    {(showAdd||editBed)&&<BedModal bed={editBed} onClose={()=>{setShowAdd(false);setEditBed(null);}} onSaved={handleSaved}/>}
    {delBed&&<DeleteConfirmDialog title="Remove Bed" message={`Remove bed "${delBed.bedNumber}"?`} onConfirm={async()=>{await bedApi.delete(delBed.id);setDelBed(null);refetch();}} onCancel={()=>setDelBed(null)}/>}
  </div>);
}