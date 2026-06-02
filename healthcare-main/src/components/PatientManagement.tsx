import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, Plus, Search, Edit, Trash2, Eye, X, AlertCircle,
  Loader2, Phone, Mail, MapPin, Calendar, Droplets, RefreshCw,
  UserPlus, FileText, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { patientApi, Patient } from '../api';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';

// ─── Patient Form Modal ───────────────────────────────────
function PatientFormModal({ patient, onClose, onSaved }: {
  patient: Patient | null; onClose: () => void; onSaved: () => void;
}) {
  const isEdit = !!patient;
  const [form, setForm] = useState({
    firstName: patient?.firstName ?? '',
    lastName:  patient?.lastName  ?? '',
    email:     patient?.email     ?? '',
    phone:     patient?.phone     ?? '',
    gender:    patient?.gender    ?? '',
    bloodGroup:patient?.bloodGroup ?? '',
    dateOfBirth: patient?.dateOfBirth ?? '',
    address:   patient?.address   ?? '',
    city:      patient?.city      ?? '',
    state:     patient?.state     ?? '',
    country:   patient?.country   ?? 'India',
    emergencyContactName:  patient?.emergencyContactName  ?? '',
    emergencyContactPhone: patient?.emergencyContactPhone ?? '',
    allergies:       patient?.allergies       ?? '',
    medicalHistory:  patient?.medicalHistory  ?? '',
    currentMedications: patient?.currentMedications ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.phone) { setError('First name and phone are required.'); return; }
    setError(''); setSaving(true);
    try {
      if (isEdit) await patientApi.update(patient!.id, form);
      else        await patientApi.create(form);
      onSaved();
    } catch (err: any) { setError(err.message ?? 'Save failed'); }
    finally { setSaving(false); }
  };

  const inp = (label: string, key: keyof typeof form, type = 'text', required = false) => (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input type={type} value={String(form[key])} onChange={set(key)} disabled={saving}
        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-60" />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-5 rounded-t-3xl flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg text-white font-semibold">{isEdit ? 'Edit Patient' : 'Register New Patient'}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={15}/>{error}</div>}

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Personal Info</p>
            <div className="grid grid-cols-2 gap-3">
              {inp('First Name', 'firstName', 'text', true)}
              {inp('Last Name',  'lastName')}
              {inp('Phone',      'phone', 'tel', true)}
              {inp('Email',      'email', 'email')}
              {inp('Date of Birth', 'dateOfBirth', 'date')}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Gender</label>
                <select value={form.gender} onChange={set('gender')} disabled={saving}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                  <option value="">Select</option>
                  {['MALE','FEMALE','OTHER'].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Blood Group</label>
                <select value={form.bloodGroup} onChange={set('bloodGroup')} disabled={saving}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                  <option value="">Select</option>
                  {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(bg => <option key={bg}>{bg}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Address</p>
            <div className="grid grid-cols-2 gap-3">
              {inp('Address',  'address')}
              {inp('City',     'city')}
              {inp('State',    'state')}
              {inp('Country',  'country')}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Emergency Contact</p>
            <div className="grid grid-cols-2 gap-3">
              {inp('Contact Name',  'emergencyContactName')}
              {inp('Contact Phone', 'emergencyContactPhone', 'tel')}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Medical Info</p>
            {['allergies','medicalHistory','currentMedications'].map(k => (
              <div key={k} className="mb-3">
                <label className="block text-xs font-medium text-slate-600 mb-1 capitalize">{k.replace(/([A-Z])/g,' $1')}</label>
                <textarea value={String(form[k as keyof typeof form])} onChange={set(k as keyof typeof form)} rows={2} disabled={saving}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none" />
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm font-medium shadow-lg disabled:opacity-60 flex items-center justify-center gap-2">
              {saving ? <><Loader2 size={14} className="animate-spin"/>Saving...</> : (isEdit ? 'Update Patient' : 'Register Patient')}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Patient Detail Modal ─────────────────────────────────
function PatientDetailModal({ patient, onClose, onEdit }: { patient: Patient; onClose: () => void; onEdit: () => void }) {
  const genderColor = patient.gender === 'MALE' ? 'from-blue-500 to-blue-600' : patient.gender === 'FEMALE' ? 'from-pink-500 to-rose-500' : 'from-purple-500 to-violet-500';
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
        <div className={`bg-gradient-to-r ${genderColor} p-6 rounded-t-3xl flex items-center justify-between`}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">{patient.firstName[0]}{patient.lastName?.[0]??''}</span>
            </div>
            <div>
              <h2 className="text-xl text-white font-bold">{patient.fullName}</h2>
              <p className="text-white/80 text-sm">{patient.patientCode}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl"><X size={20} className="text-white"/></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Age', patient.age ? `${patient.age} years` : '—'],
              ['Gender', patient.gender ?? '—'],
              ['Blood Group', patient.bloodGroup ?? '—'],
              ['Phone', patient.phone],
              ['Email', patient.email ?? '—'],
              ['City', patient.city ?? '—'],
              ['Emergency Contact', patient.emergencyContactName ?? '—'],
              ['Emergency Phone', patient.emergencyContactPhone ?? '—'],
              ['Status', patient.status === 'A' ? 'Active' : 'Inactive'],
              ['Registered', patient.registrationDate ? new Date(patient.registrationDate).toLocaleDateString() : '—'],
            ].map(([k, v]) => (
              <div key={k} className="p-3 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-500 mb-0.5">{k}</p>
                <p className="text-sm font-medium text-slate-800 truncate">{v}</p>
              </div>
            ))}
          </div>
          {patient.allergies && <div className="p-3 bg-red-50 rounded-xl"><p className="text-xs text-red-500 mb-0.5">Allergies</p><p className="text-sm text-slate-700">{patient.allergies}</p></div>}
          {patient.medicalHistory && <div className="p-3 bg-blue-50 rounded-xl"><p className="text-xs text-blue-500 mb-0.5">Medical History</p><p className="text-sm text-slate-700">{patient.medicalHistory}</p></div>}
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Close</button>
            <button onClick={onEdit} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2">
              <Edit size={14}/> Edit Patient
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────
export function PatientManagement() {
  const [search,       setSearch]       = useState('');
  const [searchInput,  setSearchInput]  = useState('');
  const [page,         setPage]         = useState(0);
  const [showAdd,      setShowAdd]      = useState(false);
  const [editPatient,  setEditPatient]  = useState<Patient | null>(null);
  const [viewPatient,  setViewPatient]  = useState<Patient | null>(null);
  const [deletePatient,setDeletePatient]= useState<Patient | null>(null);

  const { data, loading, error, refetch } = useApi(
    () => search
      ? patientApi.search(search, { page, size: 12 })
      : patientApi.getAll({ page, size: 12 }),
    [page, search]
  );

  const patients  = data?.content ?? [];
  const total     = data?.totalElements ?? 0;
  const totalPgs  = data?.totalPages ?? 1;

  const handleSearch = () => { setSearch(searchInput); setPage(0); };

  const handleSaved = () => { setShowAdd(false); setEditPatient(null); refetch(); };

  const handleDelete = async () => {
    if (!deletePatient) return;
    try { await patientApi.delete(deletePatient.id); setDeletePatient(null); refetch(); }
    catch (e: any) { alert(e.message ?? 'Delete failed'); }
  };

  const bloodGroupColor: Record<string, string> = {
    'A+':'bg-red-100 text-red-700','A-':'bg-red-100 text-red-700',
    'B+':'bg-blue-100 text-blue-700','B-':'bg-blue-100 text-blue-700',
    'O+':'bg-green-100 text-green-700','O-':'bg-green-100 text-green-700',
    'AB+':'bg-purple-100 text-purple-700','AB-':'bg-purple-100 text-purple-700',
  };

  return (
    <div className="p-6 lg:p-8 min-h-full">
      {/* Header */}
      <motion.div className="flex items-center justify-between mb-8" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Users size={24} className="text-white"/>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Patient Management</h1>
            <p className="text-slate-500 text-sm">{total} patients registered</p>
          </div>
        </div>
        <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }} onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg font-medium">
          <UserPlus size={18}/> Add Patient
        </motion.button>
      </motion.div>

      {/* Search bar */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17}/>
          <input type="text" placeholder="Search by name, phone, patient code..."
            value={searchInput} onChange={e => setSearchInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/40 shadow-sm text-sm"/>
        </div>
        <button onClick={handleSearch} className="px-5 py-3 bg-blue-500 text-white rounded-xl font-medium text-sm hover:bg-blue-600 transition-colors">Search</button>
        {search && <button onClick={() => { setSearch(''); setSearchInput(''); setPage(0); }}
          className="px-4 py-3 bg-slate-100 text-slate-600 rounded-xl text-sm hover:bg-slate-200 transition-colors">Clear</button>}
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700">
          <AlertCircle size={16}/><span className="text-sm flex-1">{error}</span>
          <button onClick={refetch} className="text-xs underline flex items-center gap-1"><RefreshCw size={12}/>Retry</button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Patient','Code','Contact','Blood','Age','Status','Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(6)].map((_,i) => (
                  <tr key={i} className="border-b border-slate-50">
                    {[...Array(7)].map((_,j) => (
                      <td key={j} className="px-5 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse"/></td>
                    ))}
                  </tr>
                ))
              ) : patients.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-16 text-slate-400">
                  <Users size={40} className="mx-auto mb-3 opacity-30"/>
                  <p className="font-medium">No patients found</p>
                  <p className="text-sm mt-1">{search ? 'Try a different search' : 'Add your first patient'}</p>
                </td></tr>
              ) : patients.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.03 }}
                  className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-bold">{p.firstName[0]}{p.lastName?.[0]??''}</span>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{p.fullName}</p>
                        <p className="text-xs text-slate-400">{p.gender ?? '—'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4"><span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded-lg">{p.patientCode}</span></td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">{p.phone}</p>
                    {p.email && <p className="text-xs text-slate-400 truncate max-w-[140px]">{p.email}</p>}
                  </td>
                  <td className="px-5 py-4">
                    {p.bloodGroup
                      ? <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${bloodGroupColor[p.bloodGroup] ?? 'bg-slate-100 text-slate-600'}`}>{p.bloodGroup}</span>
                      : <span className="text-slate-300">—</span>}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{p.age ? `${p.age} yrs` : '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.status==='A' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {p.status === 'A' ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setViewPatient(p)} title="View"
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={15}/></button>
                      <button onClick={() => setEditPatient(p)} title="Edit"
                        className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"><Edit size={15}/></button>
                      <button onClick={() => setDeletePatient(p)} title="Delete"
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15}/></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPgs > 1 && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100">
            <p className="text-sm text-slate-500">
              Showing {page * 12 + 1}–{Math.min((page + 1) * 12, total)} of {total}
            </p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(0, p-1))} disabled={page===0}
                className="p-2 hover:bg-slate-100 rounded-lg disabled:opacity-40 transition-colors"><ChevronLeft size={16}/></button>
              <span className="px-3 py-1.5 text-sm text-slate-600">Page {page+1} / {totalPgs}</span>
              <button onClick={() => setPage(p => Math.min(totalPgs-1, p+1))} disabled={page>=totalPgs-1}
                className="p-2 hover:bg-slate-100 rounded-lg disabled:opacity-40 transition-colors"><ChevronRight size={16}/></button>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {(showAdd || editPatient) && (
        <PatientFormModal patient={editPatient} onClose={() => { setShowAdd(false); setEditPatient(null); }} onSaved={handleSaved}/>
      )}
      {viewPatient && (
        <PatientDetailModal patient={viewPatient} onClose={() => setViewPatient(null)}
          onEdit={() => { setEditPatient(viewPatient); setViewPatient(null); }}/>
      )}
      {deletePatient && (
        <DeleteConfirmDialog title="Delete Patient"
          message={`Remove ${deletePatient.fullName} (${deletePatient.patientCode}) from the system?`}
          onConfirm={handleDelete} onCancel={() => setDeletePatient(null)}/>
      )}
    </div>
  );
}
