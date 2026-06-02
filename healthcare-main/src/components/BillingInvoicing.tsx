import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Receipt, Plus, Search, Edit, Trash2, AlertCircle, RefreshCw, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useApi } from "../hooks/useApi";
import { billingApi, pharmacyApi } from "../api";
import type { Invoice, InvoiceItem } from "../api";
import { DeleteConfirmDialog } from "./shared/DeleteConfirmDialog";
import Payments, { PaymentModal } from "./Payments";
const SC: Record<string,string> = {"Paid":"bg-green-100 text-green-700","Pending":"bg-amber-100 text-amber-700","Overdue":"bg-red-100 text-red-700","Partial":"bg-blue-100 text-blue-700","Cancelled":"bg-slate-100 text-slate-500"};
function InvoiceModal({inv,onClose,onSaved}:{inv:Invoice|null;onClose:()=>void;onSaved:()=>void}) {
  const isEdit=!!inv;
  const [f,setF]=useState({patientName:inv?.patientName??"",subtotal:inv?.subtotal??0,tax:inv?.tax??0,discount:inv?.discount??0,total:inv?.total??0,paid:inv?.paid??0,paymentMethod:inv?.paymentMethod??"Cash",domainStatus: (inv as any)?.domainStatus??inv?.status??"Pending",notes:inv?.notes??""});
  const [items,setItems]=useState<InvoiceItem[]>(inv?.items??[{description:'',quantity:1,unitPrice:0,amount:0}]);
  const [saving,setSaving]=useState(false);const [error,setError]=useState("");
  const set=(k:keyof typeof f)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setF(v=>({...v,[k]:e.target.type==="number"?Number(e.target.value):e.target.value}));
  const pharm = useApi(()=>pharmacyApi.getAll({page:0,size:50}),[],false);

  useEffect(()=>{
    // recalc amounts when items change
    setItems(cur=>cur.map(it=>({ ...it, amount: (Number(it.unitPrice)||0) * (Number(it.quantity)||0) })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  const submit=async(ev:React.FormEvent)=>{ev.preventDefault();if(!f.patientName){setError("Patient required");return;}setError("");setSaving(true);
    const balance=Number(f.total)-Number(f.paid);
    try{
      const payload = { ...f, balance, items };
      const res = isEdit ? await billingApi.update(inv!.id, payload) : await billingApi.create(payload);
      if (!res.success) {
        const msg = (res as any).message ?? (res as any).error ?? 'Save failed';
        setError(msg);
        return;
      }
      onSaved();
    } catch(e:any){
      setError(e?.message ?? 'Save failed');
    } finally { setSaving(false); }
  };
  const [showPayments,setShowPayments]=useState(false);
  return(<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="bg-white rounded-3xl shadow-2xl w-full max-w-lg"><div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-5 rounded-t-3xl flex items-center justify-between"><h2 className="text-lg text-white font-semibold">{isEdit?"Edit Invoice":"New Invoice"}</h2><button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button></div>
  <form onSubmit={submit} className="p-6 space-y-4">{error&&<div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
  <div className="grid grid-cols-2 gap-3">
    <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Patient Name *</label><input value={f.patientName} onChange={set("patientName")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40"/></div>
    {(["subtotal","tax","discount","total","paid"] as const).map(k=><div key={k}><label className="block text-xs font-medium text-slate-600 mb-1 capitalize">{k} ₹</label><input type="number" value={f[k]} onChange={set(k)} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40"/></div>)}
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Status</label><select value={f.domainStatus} onChange={set("domainStatus")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40">{["Pending","Paid","Partial","Overdue","Cancelled"].map(s=><option key={s}>{s}</option>)}</select></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Payment Method</label><select value={f.paymentMethod} onChange={set("paymentMethod")} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40">{["Cash","Card","UPI","Insurance","Cheque"].map(m=><option key={m}>{m}</option>)}</select></div>
    <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Notes</label><textarea value={f.notes} onChange={set("notes")} rows={2} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none"/></div>
  </div>
  <div className="pt-2">
    <h3 className="text-sm font-semibold mb-2">Items</h3>
    <div className="space-y-2">
      {items.map((it,idx)=>(<div key={idx} className="grid grid-cols-12 gap-2 items-center">
        <select value={it.pharmacyItemId||""} onChange={e=>{const v=e.target.value?Number(e.target.value):undefined; setItems(cur=>{const c=[...cur]; c[idx]={...c[idx],pharmacyItemId:v}; return c;});}} className="col-span-4 px-2 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg">
          <option value="">Select medicine (optional)</option>
          {pharm.data?.content?.map(p=>(<option key={p.id} value={p.id}>{p.name} — {p.stockQuantity} in stock</option>))}
        </select>
        <input placeholder="Description" value={it.description} onChange={e=>setItems(cur=>{const c=[...cur]; c[idx]={...c[idx],description:e.target.value}; return c;})} className="col-span-4 px-2 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"/>
        <input type="number" value={it.quantity} onChange={e=>setItems(cur=>{const c=[...cur]; c[idx]={...c[idx],quantity:Number(e.target.value),amount:(Number(e.target.value)||0)*(Number(it.unitPrice)||0)}; return c;})} className="col-span-1 px-2 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"/>
        <input type="number" value={it.unitPrice} onChange={e=>setItems(cur=>{const c=[...cur]; c[idx]={...c[idx],unitPrice:Number(e.target.value),amount:(Number(it.quantity)||0)*(Number(e.target.value)||0)}; return c;})} className="col-span-2 px-2 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"/>
        <div className="col-span-1 text-sm text-slate-600">₹{it.amount||0}</div>
        <button type="button" onClick={()=>setItems(cur=>cur.filter((_,i)=>i!==idx))} className="col-span-12 text-xs text-red-500 underline text-left">Remove</button>
      </div>))}
      <div><button type="button" onClick={()=>setItems(cur=>[...cur,{description:'',quantity:1,unitPrice:0,amount:0}])} className="px-3 py-2 bg-slate-100 rounded-lg text-sm">Add Item</button></div>
    </div>
  </div>
  <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button><button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">{saving?<><Loader2 size={14} className="animate-spin"/>Saving...</>:(isEdit?"Update":"Create")}</button></div>
  <div className="mt-4 flex justify-end"><button type="button" onClick={()=>setShowPayments(true)} className="px-3 py-2 bg-amber-50 text-amber-700 rounded">View / Record Payments</button></div>
  {showPayments && <PaymentModal invoiceId={inv?.id} onClose={()=>setShowPayments(false)} onSaved={()=>{setShowPayments(false); onSaved();}} />}
  </form></motion.div></div>);
}
export function BillingInvoicing() {
  const [search,setSearch]=useState("");const [status,setStatus]=useState("");const [page,setPage]=useState(0);
  const [showAdd,setShowAdd]=useState(false);const [editInv,setEditInv]=useState<Invoice|null>(null);const [delInv,setDelInv]=useState<Invoice|null>(null);
  const {data,loading,error,refetch}=useApi(()=>billingApi.getAll({page,size:15,search,status:status||undefined}),[page,search,status]);
  const items=data?.content??[];const total=data?.totalElements??0;const totalPgs=data?.totalPages??1;
  return(<div className="p-6 lg:p-8 min-h-full">
    <motion.div className="flex items-center justify-between mb-8" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}>
      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg"><Receipt size={24} className="text-white"/></div><div><h1 className="text-2xl font-bold text-slate-900">Billing & Invoicing</h1><p className="text-slate-500 text-sm">{total} invoices</p></div></div>
      <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>setShowAdd(true)} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg font-medium"><Plus size={18}/>New Invoice</motion.button>
    </motion.div>
    <div className="flex gap-3 mb-6">
      <div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input type="text" placeholder="Search invoice or patient..." value={search} onChange={e=>{setSearch(e.target.value);setPage(0);}} className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/40 shadow-sm text-sm"/></div>
      <select value={status} onChange={e=>{setStatus(e.target.value);setPage(0);}} className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none">{["","Pending","Paid","Partial","Overdue","Cancelled"].map(s=><option key={s} value={s}>{s||"All Status"}</option>)}</select>
      <button onClick={refetch} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"><RefreshCw size={16} className="text-slate-500"/></button>
    </div>
    {error&&<div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700"><AlertCircle size={16}/><span className="text-sm flex-1">{error}</span><button onClick={refetch} className="text-xs underline">Retry</button></div>}
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead><tr className="bg-slate-50 border-b border-slate-100">{["Invoice #","Patient","Total","Paid","Balance","Method","Status","Actions"].map(h=><th key={h} className="text-left px-4 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>)}</tr></thead>
    <tbody>{loading?[...Array(5)].map((_,i)=><tr key={i} className="border-b border-slate-50">{[...Array(8)].map((_,j)=><td key={j} className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse"/></td>)}</tr>)
    :items.length===0?<tr><td colSpan={8} className="text-center py-16 text-slate-400"><Receipt size={40} className="mx-auto mb-3 opacity-30"/><p>No invoices found</p></td></tr>
    :items.map((inv,i)=>(<motion.tr key={inv.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.03}} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
      <td className="px-4 py-4 font-mono text-xs text-slate-600 font-semibold">{inv.invoiceNumber}</td>
      <td className="px-4 py-4 text-sm text-slate-800 font-medium">{inv.patientName??"—"}</td>
      <td className="px-4 py-4 text-sm font-semibold text-slate-800">₹{Number(inv.total).toLocaleString()}</td>
      <td className="px-4 py-4 text-sm text-green-700 font-medium">₹{Number(inv.paid).toLocaleString()}</td>
      <td className="px-4 py-4 text-sm text-red-600 font-medium">₹{Number(inv.balance).toLocaleString()}</td>
      <td className="px-4 py-4 text-sm text-slate-500">{inv.paymentMethod??"—"}</td>
      <td className="px-4 py-4"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${(SC[(inv as any).domainStatus]||SC[inv.status])??"bg-slate-100 text-slate-500"}`}>{(inv as any).domainStatus || inv.status || "—"}</span></td>
      <td className="px-4 py-4"><div className="flex gap-1.5"><button onClick={()=>setEditInv(inv)} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"><Edit size={14}/></button><button onClick={()=>setDelInv(inv)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14}/></button></div></td>
    </motion.tr>))}
    </tbody></table></div>
    {totalPgs>1&&<div className="flex items-center justify-between px-5 py-4 border-t border-slate-100"><p className="text-sm text-slate-500">{total} total</p><div className="flex gap-2"><button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} className="p-2 hover:bg-slate-100 rounded-lg disabled:opacity-40"><ChevronLeft size={16}/></button><span className="px-3 py-1.5 text-sm text-slate-600">Page {page+1}/{totalPgs}</span><button onClick={()=>setPage(p=>Math.min(totalPgs-1,p+1))} disabled={page>=totalPgs-1} className="p-2 hover:bg-slate-100 rounded-lg disabled:opacity-40"><ChevronRight size={16}/></button></div></div>}
    </div>
    {(showAdd||editInv)&&<InvoiceModal inv={editInv} onClose={()=>{setShowAdd(false);setEditInv(null);}} onSaved={()=>{setShowAdd(false);setEditInv(null);refetch();}}/>}
    {/* Invoice payments modal */}
    {/* showPayments is local to InvoiceModal; render Payments in a portal would be cleaner but kept simple here */}
    {delInv&&<DeleteConfirmDialog title="Delete Invoice" message={`Delete invoice ${delInv.invoiceNumber}?`} onConfirm={async()=>{await billingApi.delete(delInv.id);setDelInv(null);refetch();}} onCancel={()=>setDelInv(null)}/>}
  </div>);
}