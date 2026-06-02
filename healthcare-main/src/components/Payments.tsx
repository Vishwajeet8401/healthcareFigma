import { useState } from "react";
import { motion } from "motion/react";
import { CreditCard, Plus, Search, X, Loader2, AlertCircle } from "lucide-react";
import { useApi, useMutation } from "../hooks/useApi";
import { paymentApi } from "../api";

export function PaymentModal({ onClose, onSaved, invoiceId }:{onClose:()=>void;onSaved:()=>void;invoiceId?:number}){
  const [form,setForm]=useState({invoiceId:invoiceId||0,amount:0,method:"Cash",transactionId:'',notes:'',status:'COMPLETED'});
  const [error,setError]=useState<string|null>(null);
  const { mutate, loading } = useMutation((data:any)=>paymentApi.create(data));
  const [savedPayment,setSavedPayment]=useState<any|null>(null);
  const [showReceipt,setShowReceipt]=useState(false);
  const submit=async(e:React.FormEvent)=>{e.preventDefault();setError(null);try{const res = await mutate(form); setSavedPayment(res); setShowReceipt(true); onSaved(); }catch(err:any){setError(err?.message||'Save failed');}};
  return (<div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"><motion.div initial={{opacity:0,scale:0.98}} animate={{opacity:1,scale:1}} className="bg-white rounded-2xl w-full max-w-md p-6 shadow-lg">
    <div className="flex items-center justify-between mb-4"><h3 className="text-lg font-semibold">Record Payment</h3><button onClick={onClose} className="p-1"><X/></button></div>
    {error&&<div className="p-3 bg-red-50 border border-red-200 rounded mb-3 text-red-700 flex items-center gap-2"><AlertCircle/>{error}</div>}
    <form onSubmit={submit} className="space-y-3">
      <div><label className="block text-xs text-slate-600 mb-1">Invoice ID</label><input type="number" value={form.invoiceId} onChange={e=>setForm(s=>({...s,invoiceId:Number(e.target.value)}))} className="w-full px-3 py-2 border rounded"/></div>
      <div><label className="block text-xs text-slate-600 mb-1">Amount</label><input type="number" value={form.amount} onChange={e=>setForm(s=>({...s,amount:Number(e.target.value)}))} className="w-full px-3 py-2 border rounded"/></div>
      {/* Method fixed to Cash only */}
      <input type="hidden" value={form.method} />
      <div><label className="block text-xs text-slate-600 mb-1">Transaction ID (optional)</label><input value={form.transactionId} onChange={e=>setForm(s=>({...s,transactionId:e.target.value}))} className="w-full px-3 py-2 border rounded"/></div>
      <div><label className="block text-xs text-slate-600 mb-1">Notes</label><input value={form.notes} onChange={e=>setForm(s=>({...s,notes:e.target.value}))} className="w-full px-3 py-2 border rounded"/></div>
      <div className="flex gap-2 justify-end"><button type="button" onClick={onClose} className="px-4 py-2 bg-slate-100 rounded">Cancel</button><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-60" disabled={loading}>{loading? <><Loader2 className="animate-spin"/> Saving...</>: 'Save'}</button></div>
    </form>
    {showReceipt && savedPayment && (
      <div className="mt-4 p-4 border rounded bg-slate-50">
        <h4 className="font-semibold mb-2">Cash Receipt</h4>
        <div id="receipt-content" className="text-sm">
          <div>Receipt ID: {savedPayment.id}</div>
          <div>Invoice: {savedPayment.invoiceId}</div>
          <div>Amount: ₹{Number(savedPayment.amount).toLocaleString()}</div>
          <div>Method: Cash</div>
          <div>Time: {savedPayment.processedAt ?? new Date().toISOString()}</div>
        </div>
        <div className="mt-3 flex gap-2 justify-end"><button onClick={()=>{window.print();}} className="px-3 py-2 bg-white border rounded">Print</button><button onClick={()=>setShowReceipt(false)} className="px-3 py-2 bg-slate-100 rounded">Close</button></div>
      </div>
    )}
  </motion.div></div>);
}

export default function Payments(){
  const [page,setPage]=useState(0);
  const [showAdd,setShowAdd]=useState(false);
  const { data, loading, error, refetch } = useApi(()=>paymentApi.getAll({page,size:15}),[page]);
  const payments = data?.content ?? [];
  return (<div className="p-6 lg:p-8"><div className="flex items-center justify-between mb-6"><h2 className="text-xl font-bold">Payments</h2><button onClick={()=>setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded"><Plus size={16}/>New Payment</button></div>
    {error && <div className="p-3 bg-red-50 border border-red-200 text-red-700">{error}</div>}
    <div className="bg-white rounded-lg shadow overflow-hidden"><table className="w-full"><thead className="bg-slate-50"><tr><th className="px-4 py-2 text-left">ID</th><th className="px-4 py-2 text-left">Invoice</th><th className="px-4 py-2 text-left">Amount</th><th className="px-4 py-2 text-left">Method</th><th className="px-4 py-2 text-left">Status</th><th className="px-4 py-2 text-left">Processed</th></tr></thead>
    <tbody>{loading?[...Array(5)].map((_,i)=>(<tr key={i}><td colSpan={6} className="p-4"><div className="h-4 bg-slate-200 rounded animate-pulse"/></td></tr>)):
      payments.length===0?<tr><td colSpan={6} className="p-6 text-center text-slate-500">No payments found</td></tr>:
      payments.map(p=>(<tr key={p.id} className="border-t"><td className="px-4 py-3">{p.id}</td><td className="px-4 py-3">{p.invoiceId}</td><td className="px-4 py-3">₹{Number(p.amount).toLocaleString()}</td><td className="px-4 py-3">{p.method}</td><td className="px-4 py-3">{p.status}</td><td className="px-4 py-3">{p.processedAt??'—'}</td></tr>))}
    </tbody></table></div>
    {showAdd && <PaymentModal onClose={()=>{setShowAdd(false);refetch();}} onSaved={()=>{setShowAdd(false);refetch();}}/>}
  </div>);
}
