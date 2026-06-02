import { useState } from 'react';
import { motion } from 'motion/react';
import { Droplets, Plus, Search, Edit, Trash2, AlertCircle, RefreshCw, Loader2, X, ChevronLeft, ChevronRight, Users, FileText } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { bloodBankApi } from '../api';
import type { BloodDonor, BloodRequest } from '../api';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';

const BG: Record<string,string> = {'A+':'bg-red-500','A-':'bg-red-400','B+':'bg-orange-500','B-':'bg-orange-400','O+':'bg-blue-500','O-':'bg-blue-400','AB+':'bg-purple-500','AB-':'bg-purple-400'};
const SS: Record<string,string> = {'Adequate':'bg-green-100 text-green-700','Low':'bg-amber-100 text-amber-700','Critical':'bg-red-100 text-red-700','Active':'bg-green-100 text-green-700','Deferred':'bg-amber-100 text-amber-700','Inactive':'bg-slate-100 text-slate-500','Pending':'bg-amber-100 text-amber-700','Approved':'bg-blue-100 text-blue-700','Fulfilled':'bg-green-100 text-green-700','Rejected':'bg-red-100 text-red-700'};

function DonorModal({donor,onClose,onSaved}:{donor:BloodDonor|null;onClose:()=>void;onSaved:()=>void}) {
  const isEdit=!!donor;
  const [form,setForm]=useState({name:donor?.name??'',bloodGroup:donor?.bloodGroup??'A+',phone:donor?.phone??'',email:donor?.email??'',age:donor?.age??18,gender:donor?.gender??'Male',lastDonated:donor?.lastDonated??'',totalDonations:donor?.totalDonations??0,status:donor?.status??'Active'});
  const [saving,setSaving]=useState(false);const [error,setError]=useState('');
  const set=(k:keyof typeof form)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>setForm(f=>({...f,[k]:e.target.type==='number'?Number(e.target.value):e.target.value}));
  const submit=async(ev:React.FormEvent)=>{ev.preventDefault();if(!form.name){setError('Name required');return;}setError('');setSaving(true);try{const payload = { ...form }; if(payload.lastDonated === '') { delete (payload as any).lastDonated; } isEdit?await bloodBankApi.updateDonor(donor!.id,payload):await bloodBankApi.createDonor(payload);onSaved();}catch(e:any){setError(e.message??'Save failed');}finally{setSaving(false);}};
  const inp=(l:string,k:keyof typeof form,type='text')=>(<div><label className="block text-xs font-medium text-slate-600 mb-1">{l}</label><input type={type} value={String(form[k])} onChange={set(k)} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40"/></div>);
  const sel=(l:string,k:keyof typeof form,opts:string[])=>(<div><label className="block text-xs font-medium text-slate-600 mb-1">{l}</label><select value={String(form[k])} onChange={set(k)} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40">{opts.map(o=><option key={o}>{o}</option>)}</select></div>);
  return(<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"><div className="bg-gradient-to-r from-red-500 to-rose-500 p-5 rounded-t-3xl flex items-center justify-between sticky top-0"><h2 className="text-lg text-white font-semibold">{isEdit?'Edit Donor':'Register Donor'}</h2><button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button></div>
  <form onSubmit={submit} className="p-6 space-y-4">{error&&<div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
  <div className="grid grid-cols-2 gap-3"><div className="col-span-2">{inp('Full Name *','name')}</div>{sel('Blood Group','bloodGroup',['A+','A-','B+','B-','O+','O-','AB+','AB-'])}{sel('Gender','gender',['Male','Female','Other'])}{inp('Age','age','number')}{inp('Phone','phone')}<div className="col-span-2">{inp('Email','email','email')}</div>{inp('Last Donated','lastDonated','date')}{inp('Total Donations','totalDonations','number')}{isEdit&&sel('Status','status',['Active','Deferred','Inactive'])}</div>
  <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button><button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">{saving?<><Loader2 size={14} className="animate-spin"/>Saving...</>:(isEdit?'Update':'Register')}</button></div>
  </form></motion.div></div>);
}

function RequestModal({req,onClose,onSaved}:{req:BloodRequest|null;onClose:()=>void;onSaved:()=>void}) {
  const isEdit=!!req;
  const [form,setForm]=useState({patientName:req?.patientName??'',bloodGroup:req?.bloodGroup??'A+',unitsNeeded:req?.unitsNeeded??1,priority:req?.priority??'Normal',requestedBy:req?.requestedBy??'',purpose:req?.purpose??'',status:req?.status??'Pending'});
  const [saving,setSaving]=useState(false);const [error,setError]=useState('');
  const set=(k:keyof typeof form)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setForm(f=>({...f,[k]:e.target.type==='number'?Number(e.target.value):e.target.value}));
  const submit=async(ev:React.FormEvent)=>{ev.preventDefault();if(!form.patientName){setError('Patient name required');return;}setError('');setSaving(true);try{isEdit?await bloodBankApi.updateRequest(req!.id,form):await bloodBankApi.createRequest(form);onSaved();}catch(e:any){setError(e.message??'Save failed');}finally{setSaving(false);}};
  return(<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="bg-white rounded-3xl shadow-2xl w-full max-w-lg"><div className="bg-gradient-to-r from-red-500 to-rose-500 p-5 rounded-t-3xl flex items-center justify-between"><h2 className="text-lg text-white font-semibold">{isEdit?'Update Request':'New Blood Request'}</h2><button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button></div>
  <form onSubmit={submit} className="p-6 space-y-4">{error&&<div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
  <div className="grid grid-cols-2 gap-3">
    <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Patient Name *</label><input value={form.patientName} onChange={set('patientName')} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40"/></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Blood Group</label><select value={form.bloodGroup} onChange={set('bloodGroup')} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40">{['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(g=><option key={g}>{g}</option>)}</select></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Units Needed</label><input type="number" min={1} value={form.unitsNeeded} onChange={set('unitsNeeded')} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40"/></div>
    <div><label className="block text-xs font-medium text-slate-600 mb-1">Priority</label><select value={form.priority} onChange={set('priority')} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40">{['Normal','Urgent','Critical'].map(p=><option key={p}>{p}</option>)}</select></div>
    {isEdit&&<div><label className="block text-xs font-medium text-slate-600 mb-1">Status</label><select value={form.status} onChange={set('status')} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40">{['Pending','Approved','Fulfilled','Rejected'].map(s=><option key={s}>{s}</option>)}</select></div>}
    <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Requested By</label><input value={form.requestedBy} onChange={set('requestedBy')} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40"/></div>
    <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Purpose</label><textarea value={form.purpose} onChange={set('purpose')} rows={2} disabled={saving} className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/40 resize-none"/></div>
  </div>
  <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button><button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">{saving?<><Loader2 size={14} className="animate-spin"/>Saving...</>:(isEdit?'Update':'Submit')}</button></div>
  </form></motion.div></div>);
}

export function BloodBank() {
  const [tab,setTab]=useState<'inventory'|'donors'|'requests'>('inventory');
  const [search,setSearch]=useState('');const [page,setPage]=useState(0);
  const [showDonor,setShowDonor]=useState(false);const [editDonor,setEditDonor]=useState<BloodDonor|null>(null);const [delDonor,setDelDonor]=useState<BloodDonor|null>(null);
  const [showReq,setShowReq]=useState(false);const [editReq,setEditReq]=useState<BloodRequest|null>(null);const [delReq,setDelReq]=useState<BloodRequest|null>(null);
  const {data:stocks,loading:sLoad,refetch:refStocks}=useApi(()=>bloodBankApi.getStocks(),[]);
  const {data:donorPg,loading:dLoad,refetch:refDonors}=useApi(()=>bloodBankApi.getDonors({page,size:10,search}),[page,search,tab]);
  const {data:reqPg,loading:rLoad,refetch:refReqs}=useApi(()=>bloodBankApi.getRequests({page,size:10}),[page,tab]);
  const donors=donorPg?.content??[];const reqs=reqPg?.content??[];
  const dTotal=donorPg?.totalElements??0;const rTotal=reqPg?.totalElements??0;
  const dPgs=donorPg?.totalPages??1;const rPgs=reqPg?.totalPages??1;
  return(
    <div className="p-6 lg:p-8 min-h-full">
      <motion.div className="flex items-center justify-between mb-8" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}>
        <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg"><Droplets size={24} className="text-white"/></div><div><h1 className="text-2xl font-bold text-slate-900">Blood Bank</h1><p className="text-slate-500 text-sm">Inventory · Donors · Requests</p></div></div>
        <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>tab==='donors'?setShowDonor(true):setShowReq(true)} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl shadow-lg font-medium"><Plus size={18}/>{tab==='donors'?'Add Donor':tab==='requests'?'New Request':'Update Stock'}</motion.button>
      </motion.div>
      <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl mb-8 w-fit">
        {[{id:'inventory',label:'Blood Inventory',icon:Droplets},{id:'donors',label:`Donors (${dTotal})`,icon:Users},{id:'requests',label:`Requests (${rTotal})`,icon:FileText}].map((t:any)=>(
          <button key={t.id} onClick={()=>{setTab(t.id);setPage(0);}} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${tab===t.id?'bg-white text-red-600 shadow-sm':'text-slate-600 hover:text-slate-800'}`}><t.icon size={15}/>{t.label}</button>
        ))}
      </div>

      {tab==='inventory'&&(
        <div><div className="flex items-center justify-between mb-4"><p className="text-sm text-slate-500">Live blood stock levels</p><button onClick={refStocks} className="p-2 hover:bg-slate-100 rounded-xl"><RefreshCw size={15} className="text-slate-500"/></button></div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {sLoad?[...Array(8)].map((_,i)=><div key={i} className="bg-white rounded-2xl p-5 animate-pulse border border-slate-100 h-32"/>)
          :(stocks??[]).map((s:any,i:number)=>(
            <motion.div key={s.bloodGroup} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3"><div className={`w-10 h-10 ${BG[s.bloodGroup]??'bg-red-500'} rounded-xl flex items-center justify-center`}><span className="text-white text-xs font-bold">{s.bloodGroup}</span></div><span className={`text-xs font-medium px-2 py-1 rounded-full ${SS[s.status]??'bg-slate-100 text-slate-500'}`}>{s.status}</span></div>
              <p className="text-3xl font-bold text-slate-900">{s.units}</p><p className="text-xs text-slate-400 mt-1">Min: {s.reorderLevel} units</p>
              <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all ${s.status==='Critical'?'bg-red-500':s.status==='Low'?'bg-amber-400':'bg-green-500'}`} style={{width:`${Math.min(100,(s.units/(s.reorderLevel*2))*100)}%`}}/></div>
            </motion.div>
          ))}
        </div></div>
      )}

      {tab==='donors'&&(
        <div>
          <div className="flex gap-3 mb-5"><div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input type="text" placeholder="Search donors..." value={search} onChange={e=>{setSearch(e.target.value);setPage(0);}} className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/40 shadow-sm text-sm"/></div><button onClick={refDonors} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"><RefreshCw size={16} className="text-slate-500"/></button></div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead><tr className="bg-slate-50 border-b border-slate-100">{['Name','Blood Group','Age','Phone','Last Donated','Donations','Status','Actions'].map(h=><th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>)}</tr></thead>
          <tbody>{dLoad?[...Array(4)].map((_,i)=><tr key={i} className="border-b border-slate-50">{[...Array(8)].map((_,j)=><td key={j} className="px-5 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse"/></td>)}</tr>)
          :donors.length===0?<tr><td colSpan={8} className="text-center py-12 text-slate-400"><Users size={36} className="mx-auto mb-2 opacity-30"/><p>No donors found</p></td></tr>
          :donors.map((d,i)=>(
            <motion.tr key={d.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.03}} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
              <td className="px-5 py-3.5 font-medium text-slate-900 text-sm">{d.name}</td>
              <td className="px-5 py-3.5"><span className={`text-xs font-bold px-2 py-1 rounded-lg text-white ${BG[d.bloodGroup??'']??'bg-red-500'}`}>{d.bloodGroup}</span></td>
              <td className="px-5 py-3.5 text-sm text-slate-600">{d.age??'—'}</td>
              <td className="px-5 py-3.5 text-sm text-slate-600">{d.phone??'—'}</td>
              <td className="px-5 py-3.5 text-sm text-slate-500">{d.lastDonated?new Date(d.lastDonated).toLocaleDateString('en-IN'):'—'}</td>
              <td className="px-5 py-3.5 text-sm font-medium text-slate-800">{d.totalDonations??0}</td>
              <td className="px-5 py-3.5"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${SS[d.status]??'bg-slate-100 text-slate-500'}`}>{d.status}</span></td>
              <td className="px-5 py-3.5"><div className="flex gap-1.5"><button onClick={()=>setEditDonor(d)} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"><Edit size={14}/></button><button onClick={()=>setDelDonor(d)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14}/></button></div></td>
            </motion.tr>
          ))}</tbody></table></div>
          {dPgs>1&&<div className="flex items-center justify-between px-5 py-4 border-t border-slate-100"><p className="text-sm text-slate-500">{dTotal} total</p><div className="flex gap-2"><button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} className="p-2 hover:bg-slate-100 rounded-lg disabled:opacity-40"><ChevronLeft size={15}/></button><span className="px-3 py-1.5 text-sm">{page+1}/{dPgs}</span><button onClick={()=>setPage(p=>Math.min(dPgs-1,p+1))} disabled={page>=dPgs-1} className="p-2 hover:bg-slate-100 rounded-lg disabled:opacity-40"><ChevronRight size={15}/></button></div></div>}
          </div>
        </div>
      )}

      {tab==='requests'&&(
        <div>
          <div className="flex justify-end mb-5"><button onClick={refReqs} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"><RefreshCw size={16} className="text-slate-500"/></button></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rLoad?[...Array(6)].map((_,i)=><div key={i} className="bg-white rounded-2xl p-5 animate-pulse border border-slate-100 h-40"/>)
            :reqs.length===0?<div className="col-span-3 text-center py-16 text-slate-400"><FileText size={40} className="mx-auto mb-3 opacity-30"/><p>No requests found</p></div>
            :reqs.map((r,i)=>(
              <motion.div key={r.id} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div><p className="font-semibold text-slate-900">{r.patientName}</p><p className="text-xs text-slate-400 mt-0.5">{r.requestedBy||'—'}</p></div>
                  <div className="flex flex-col items-end gap-1"><span className={`text-xs font-bold px-2 py-1 rounded-lg text-white ${BG[r.bloodGroup??'']??'bg-red-500'}`}>{r.bloodGroup}</span><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${SS[r.status]??'bg-slate-100 text-slate-500'}`}>{r.status}</span></div>
                </div>
                <div className="flex items-center justify-between text-sm mb-4"><span className="text-slate-600">{r.unitsNeeded} unit{(r.unitsNeeded??0)>1?'s':''} needed</span>{r.priority&&<span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.priority==='Critical'?'bg-red-100 text-red-700':r.priority==='Urgent'?'bg-amber-100 text-amber-700':'bg-slate-100 text-slate-600'}`}>{r.priority}</span>}</div>
                <div className="flex gap-2 pt-3 border-t border-slate-100"><button onClick={()=>setEditReq(r)} className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 bg-amber-50 text-amber-700 rounded-xl hover:bg-amber-100 font-medium"><Edit size={12}/>Update</button><button onClick={()=>setDelReq(r)} className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100"><Trash2 size={12}/></button></div>
              </motion.div>
            ))}
          </div>
          {rPgs>1&&<div className="flex items-center justify-center gap-3 mt-6"><button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40"><ChevronLeft size={16}/></button><span className="text-sm text-slate-500">Page {page+1} of {rPgs}</span><button onClick={()=>setPage(p=>Math.min(rPgs-1,p+1))} disabled={page>=rPgs-1} className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40"><ChevronRight size={16}/></button></div>}
        </div>
      )}

      {(showDonor||editDonor)&&<DonorModal donor={editDonor} onClose={()=>{setShowDonor(false);setEditDonor(null);}} onSaved={()=>{setShowDonor(false);setEditDonor(null);refDonors();}}/>}
      {delDonor&&<DeleteConfirmDialog title="Remove Donor" message={`Remove "${delDonor.name}"?`} onConfirm={async()=>{await bloodBankApi.deleteDonor(delDonor.id);setDelDonor(null);refDonors();}} onCancel={()=>setDelDonor(null)}/>}
      {(showReq||editReq)&&<RequestModal req={editReq} onClose={()=>{setShowReq(false);setEditReq(null);}} onSaved={()=>{setShowReq(false);setEditReq(null);refReqs();}}/>}
      {delReq&&<DeleteConfirmDialog title="Delete Request" message={`Delete request for "${delReq.patientName}"?`} onConfirm={async()=>{await bloodBankApi.deleteRequest(delReq.id);setDelReq(null);refReqs();}} onCancel={()=>setDelReq(null)}/>}
    </div>
  );
}
