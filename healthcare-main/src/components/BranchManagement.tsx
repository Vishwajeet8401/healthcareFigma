import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2, Plus, Search, Edit, Trash2, Eye, X,
  AlertCircle, Loader2, Phone, Mail, MapPin, Clock, RefreshCw
} from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { branchApi, Branch } from '../api';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';

function BranchFormModal({ branch, onClose, onSaved }: { branch: Branch | null; onClose: () => void; onSaved: () => void }) {
  const isEdit = !!branch;
  const [form, setForm] = useState({
    branchCode:  branch?.branchCode  ?? '',
    name:        branch?.name        ?? '',
    description: branch?.description ?? '',
    phone:       branch?.phone       ?? '',
    email:       branch?.email       ?? '',
    address:     branch?.address     ?? '',
    city:        branch?.city        ?? '',
    state:       branch?.state       ?? '',
    country:     branch?.country     ?? 'India',
    openingTime: branch?.openingTime ?? '09:00',
    closingTime: branch?.closingTime ?? '18:00',
    workingDays: branch?.workingDays ?? 'MON,TUE,WED,THU,FRI,SAT',
    isMainBranch: branch?.isMainBranch ?? false,
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm(f => ({ ...f, [k]: e.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || (!isEdit && !form.branchCode)) { setError('Name and branch code are required.'); return; }
    setError(''); setSaving(true);
    try {
      if (isEdit) await branchApi.update(branch!.id, form);
      else        await branchApi.create(form as any);
      onSaved();
    } catch (err: any) { setError(err.message ?? 'Save failed'); }
    finally { setSaving(false); }
  };

  const inp = (label: string, key: keyof typeof form, type = 'text', req = false) => (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}{req && <span className="text-red-500 ml-0.5">*</span>}</label>
      <input type={type} value={String(form[key])} onChange={set(key)} disabled={saving}
        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/40 disabled:opacity-60"/>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-5 rounded-t-3xl flex items-center justify-between sticky top-0">
          <h2 className="text-lg text-white font-semibold">{isEdit ? 'Edit Branch' : 'Add New Branch'}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
          <div className="grid grid-cols-2 gap-3">
            {!isEdit && inp('Branch Code', 'branchCode', 'text', true)}
            {inp('Branch Name', 'name', 'text', true)}
            {inp('Phone',       'phone',  'tel')}
            {inp('Email',       'email',  'email')}
            {inp('Address',     'address')}
            {inp('City',        'city')}
            {inp('State',       'state')}
            {inp('Country',     'country')}
            {inp('Opening Time','openingTime','time')}
            {inp('Closing Time','closingTime','time')}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Working Days (comma separated)</label>
            <input type="text" value={form.workingDays} onChange={set('workingDays')} disabled={saving}
              placeholder="MON,TUE,WED,THU,FRI,SAT"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/40"/>
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isMainBranch} onChange={e => setForm(f => ({ ...f, isMainBranch: e.target.checked }))} className="w-4 h-4 accent-green-500"/>
            <span className="text-sm text-slate-700">Main Branch</span>
          </label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">
              {saving ? <><Loader2 size={14} className="animate-spin"/>Saving...</> : (isEdit ? 'Update' : 'Add Branch')}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export function BranchManagement() {
  const [search,      setSearch]     = useState('');
  const [page,        setPage]       = useState(0);
  const [size, setSize] = useState(12);
  const [showAdd,     setShowAdd]    = useState(false);
  const [editBranch,  setEditBranch] = useState<Branch | null>(null);
  const [deleteBranch,setDeleteBranch]= useState<Branch | null>(null);
  const [viewBranch,  setViewBranch] = useState<Branch | null>(null);

  const { data, loading, error, refetch } = useApi(
    () => branchApi.getAll({ page, size, search }), [page, search, size]
  );

  const branches = data?.content ?? [];
  const total    = data?.totalElements ?? 0;
  const totalPgs = data?.totalPages ?? 1;

  const handleSaved = () => { setShowAdd(false); setEditBranch(null); refetch(); };
  const handleDelete = async () => {
    if (!deleteBranch) return;
    try { await branchApi.delete(deleteBranch.id); setDeleteBranch(null); refetch(); }
    catch (e: any) { alert(e.message ?? 'Delete failed'); }
  };

  return (
    <div className="p-6 lg:p-8 min-h-full">
      <motion.div className="flex items-center justify-between mb-8" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Building2 size={24} className="text-white"/>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Branch Management</h1>
            <p className="text-slate-500 text-sm">{total} branches</p>
          </div>
        </div>
        <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }} onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg font-medium">
          <Plus size={18}/> Add Branch
        </motion.button>
      </motion.div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17}/>
        <input type="text" placeholder="Search branches..." value={search}
          onChange={e => { setSearch(e.target.value); setPage(0); }}
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/40 shadow-sm text-sm"/>
      </div>
      <div className="flex items-center justify-end gap-3 mb-4">
        <label className="text-sm text-slate-500">Page size:</label>
        <select value={size} onChange={e => { setSize(Number(e.target.value)); setPage(0); }} className="px-3 py-2 border rounded-lg bg-white text-sm">
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700">
          <AlertCircle size={16}/><span className="text-sm flex-1">{error}</span>
          <button onClick={refetch} className="text-xs underline flex items-center gap-1"><RefreshCw size={11}/>Retry</button>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_,i) => <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-slate-100 h-44"/>)}
        </div>
      ) : branches.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <Building2 size={48} className="mx-auto mb-4 opacity-30"/>
          <p className="font-medium">No branches found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {branches.map((b, i) => (
              <motion.div key={b.id} layout initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,scale:0.95 }}
                transition={{ delay: i*0.04 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow flex-shrink-0">
                      <Building2 size={20} className="text-white"/>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm leading-tight">{b.name}</h3>
                      <p className="text-xs text-slate-400 font-mono">{b.branchCode}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${b.status==='A' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {b.status==='A' ? 'Active' : 'Inactive'}
                    </span>
                    {b.isMainBranch && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Main</span>}
                  </div>
                </div>
                <div className="space-y-1.5">
                  {b.phone && <div className="flex items-center gap-2 text-xs text-slate-500"><Phone size={12}/>{b.phone}</div>}
                  {b.email && <div className="flex items-center gap-2 text-xs text-slate-500"><Mail size={12}/><span className="truncate">{b.email}</span></div>}
                  {b.city  && <div className="flex items-center gap-2 text-xs text-slate-500"><MapPin size={12}/>{b.city}{b.state ? `, ${b.state}` : ''}</div>}
                  {b.openingTime && <div className="flex items-center gap-2 text-xs text-slate-500"><Clock size={12}/>{b.openingTime} – {b.closingTime}</div>}
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                  <button onClick={() => setViewBranch(b)} className="flex-1 flex items-center justify-center gap-1 text-xs py-2 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors font-medium"><Eye size={12}/>View</button>
                  <button onClick={() => setEditBranch(b)} className="flex-1 flex items-center justify-center gap-1 text-xs py-2 bg-amber-50 text-amber-700 rounded-xl hover:bg-amber-100 transition-colors font-medium"><Edit size={12}/>Edit</button>
                  <button onClick={() => setDeleteBranch(b)} className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"><Trash2 size={12}/></button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {(showAdd || editBranch) && <BranchFormModal branch={editBranch} onClose={() => { setShowAdd(false); setEditBranch(null); }} onSaved={handleSaved}/>}
      {totalPgs>1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-colors">Previous</button>
          <span className="px-4 py-2 text-sm text-slate-500">Page {page+1} of {totalPgs}</span>
          <button onClick={() => setPage(p => Math.min(totalPgs - 1, p + 1))} disabled={page >= totalPgs - 1}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
        </div>
      )}
      {deleteBranch && <DeleteConfirmDialog title="Delete Branch" message={`Delete branch "${deleteBranch.name}"?`} onConfirm={handleDelete} onCancel={() => setDeleteBranch(null)}/>}
      {viewBranch && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }} className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold">{viewBranch.name}</h3>
              <button onClick={() => setViewBranch(null)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X size={18}/></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Code',     viewBranch.branchCode],
                ['Phone',    viewBranch.phone ?? '—'],
                ['Email',    viewBranch.email ?? '—'],
                ['Address',  viewBranch.address ?? '—'],
                ['City',     viewBranch.city ?? '—'],
                ['State',    viewBranch.state ?? '—'],
                ['Hours',    `${viewBranch.openingTime ?? '—'} – ${viewBranch.closingTime ?? '—'}`],
                ['Days',     viewBranch.workingDays ?? '—'],
                ['Main',     viewBranch.isMainBranch ? 'Yes' : 'No'],
                ['Status',   viewBranch.status === 'A' ? 'Active' : 'Inactive'],
              ].map(([k,v]) => (
                <div key={k} className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-0.5">{k}</p>
                  <p className="text-sm font-medium text-slate-800 truncate">{v}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setViewBranch(null)} className="w-full mt-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200">Close</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
