import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar, Plus, Search, Edit, Trash2, Eye, X, AlertCircle,
  Loader2, Clock, User, Stethoscope, CheckCircle, XCircle,
  ChevronLeft, ChevronRight, RefreshCw, Filter
} from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { appointmentApi, doctorApi, patientApi, Appointment } from '../api';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';

const STATUS_COLORS: Record<string, string> = {
  SCHEDULED: 'bg-blue-100 text-blue-700',
  CONFIRMED:  'bg-cyan-100 text-cyan-700',
  COMPLETED:  'bg-green-100 text-green-700',
  CANCELLED:  'bg-red-100 text-red-700',
  NO_SHOW:    'bg-amber-100 text-amber-700',
  IN_PROGRESS:'bg-purple-100 text-purple-700',
};

const APPT_TYPES = ['CONSULTATION','FOLLOW_UP','EMERGENCY','ROUTINE'];
const STATUSES   = ['','SCHEDULED','CONFIRMED','IN_PROGRESS','COMPLETED','CANCELLED','NO_SHOW'];

// ─── Book Appointment Modal ───────────────────────────────
function BookModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    patientId: '', doctorId: '', appointmentDate: '',
    startTime: '', endTime: '', appointmentType: 'CONSULTATION',
    reason: '', notes: '', consultationFee: '',
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  // Patients: load a small page by default and use search when the user types
  const [patientQuery, setPatientQuery] = useState('');
  const [patientPage, setPatientPage] = useState(0);

  const { data: initialPatients } = useApi(() => patientApi.getAll({ page: 0, size: 10 }), []);
  const { data: searchPatients } = useApi(() => patientApi.search(patientQuery, { page: patientPage, size: 10 }), [patientQuery, patientPage], patientQuery.trim() === '');
  const { data: dData } = useApi(() => doctorApi.getActive(), []);

  const patients = patientQuery.trim() ? (searchPatients?.content ?? []) : (initialPatients?.content ?? []);
  const doctors  = dData ?? [];

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.patientId || !form.doctorId || !form.appointmentDate || !form.startTime) {
      setError('Patient, doctor, date and time are required.'); return;
    }
    setError(''); setSaving(true);
    try {
      await appointmentApi.create({
        patient: { id: Number(form.patientId) },
        doctor:  { id: Number(form.doctorId) },
        appointmentDate: form.appointmentDate,
        startTime: form.startTime,
        endTime:   form.endTime || undefined,
        appointmentType: form.appointmentType,
        reason: form.reason,
        notes:  form.notes,
        consultationFee: form.consultationFee ? Number(form.consultationFee) : undefined,
      });
      onSaved();
    } catch (err: any) { setError(err.message ?? 'Booking failed'); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-violet-500 to-purple-600 p-5 rounded-t-3xl flex items-center justify-between sticky top-0">
          <h2 className="text-lg text-white font-semibold">Book Appointment</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg"><X size={20} className="text-white"/></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"><AlertCircle size={14}/>{error}</div>}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Patient <span className="text-red-500">*</span></label>
            <div>
              <input value={patientQuery} onChange={(e) => { setPatientQuery(e.target.value); setPatientPage(0); }}
                placeholder="Search patients by name or code..." disabled={saving}
                className="w-full px-3 py-2.5 mb-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
              <select value={form.patientId} onChange={set('patientId')} disabled={saving} required
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40">
                <option value="">Select patient...</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.fullName} — {p.patientCode}</option>)}
              </select>
              { (searchPatients?.totalPages ?? initialPatients?.totalPages ?? 0) > (patientPage + 1) && (
                <div className="mt-2 text-right">
                  <button type="button" onClick={() => setPatientPage(p => p + 1)} className="text-xs text-blue-600 underline">Load more</button>
                </div>
              )}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Doctor <span className="text-red-500">*</span></label>
            <select value={form.doctorId} onChange={set('doctorId')} disabled={saving} required
              className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40">
              <option value="">Select doctor...</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.fullName} — {d.specialization}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Date <span className="text-red-500">*</span></label>
              <input type="date" value={form.appointmentDate} onChange={set('appointmentDate')} disabled={saving} required min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Start Time <span className="text-red-500">*</span></label>
              <input type="time" value={form.startTime} onChange={set('startTime')} disabled={saving} required
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">End Time</label>
              <input type="time" value={form.endTime} onChange={set('endTime')} disabled={saving}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
              <select value={form.appointmentType} onChange={set('appointmentType')} disabled={saving}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40">
                {APPT_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Consultation Fee (₹)</label>
            <input type="number" value={form.consultationFee} onChange={set('consultationFee')} disabled={saving} placeholder="0"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Reason</label>
            <input type="text" value={form.reason} onChange={set('reason')} disabled={saving} placeholder="Chief complaint..."
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Notes</label>
            <textarea value={form.notes} onChange={set('notes')} rows={2} disabled={saving}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40 resize-none"/>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">
              {saving ? <><Loader2 size={14} className="animate-spin"/>Booking...</> : 'Book Appointment'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Status Update Modal ──────────────────────────────────
function StatusModal({ appt, onClose, onSaved }: { appt: Appointment; onClose: () => void; onSaved: () => void }) {
  const [status, setStatus] = useState(appt.appointmentStatus);
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try { await appointmentApi.updateStatus(appt.id, status, reason); onSaved(); }
    catch (e: any) { alert(e.message ?? 'Update failed'); setSaving(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Update Status</h3>
        <p className="text-sm text-slate-500 mb-4">Appointment #{appt.appointmentCode}</p>
        <select value={status} onChange={e => setStatus(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-violet-500/40">
          {STATUSES.slice(1).map(s => <option key={s}>{s}</option>)}
        </select>
        {status === 'CANCELLED' && (
          <input type="text" placeholder="Cancellation reason..." value={reason} onChange={e => setReason(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-violet-500/40"/>
        )}
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">
            {saving ? <Loader2 size={14} className="animate-spin"/> : null} Save
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────
export function AppointmentsModule() {
  const [page,        setPage]       = useState(0);
  const [status,      setStatus]     = useState('');
  const [showBook,    setShowBook]   = useState(false);
  const [statusAppt,  setStatusAppt] = useState<Appointment | null>(null);
  const [deleteAppt,  setDeleteAppt] = useState<Appointment | null>(null);
  const [viewAppt,    setViewAppt]   = useState<Appointment | null>(null);

  const { data, loading, error, refetch } = useApi(
    () => appointmentApi.getAll({ page, size: 15, status: status || undefined }),
    [page, status]
  );

  const appointments = data?.content ?? [];
  const total        = data?.totalElements ?? 0;
  const totalPgs     = data?.totalPages ?? 1;

  const handleSaved = () => { setShowBook(false); setStatusAppt(null); refetch(); };

  const handleDelete = async () => {
    if (!deleteAppt) return;
    try { await appointmentApi.delete(deleteAppt.id); setDeleteAppt(null); refetch(); }
    catch (e: any) { alert(e.message ?? 'Delete failed'); }
  };

  return (
    <div className="p-6 lg:p-8 min-h-full">
      {/* Header */}
      <motion.div className="flex items-center justify-between mb-8" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Calendar size={24} className="text-white"/>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
            <p className="text-slate-500 text-sm">{total} total appointments</p>
          </div>
        </div>
        <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }} onClick={() => setShowBook(true)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl shadow-lg font-medium">
          <Plus size={18}/> Book Appointment
        </motion.button>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {STATUSES.map(s => (
          <button key={s} onClick={() => { setStatus(s); setPage(0); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              status === s
                ? 'bg-violet-500 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}>
            {s || 'All'}
          </button>
        ))}
        <button onClick={refetch} className="ml-auto p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
          <RefreshCw size={16}/>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700">
          <AlertCircle size={16}/><span className="text-sm flex-1">{error}</span>
          <button onClick={refetch} className="text-xs underline">Retry</button>
        </div>
      )}

      {/* Cards grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_,i) => (
            <div key={i} className="bg-white rounded-2xl p-5 animate-pulse border border-slate-100">
              <div className="h-4 bg-slate-200 rounded mb-3 w-2/3"/>
              <div className="h-3 bg-slate-200 rounded mb-2 w-1/2"/>
              <div className="h-3 bg-slate-200 rounded w-3/4"/>
            </div>
          ))}
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-20">
          <Calendar size={48} className="text-slate-300 mx-auto mb-4"/>
          <p className="text-slate-500 font-medium">No appointments found</p>
          <p className="text-slate-400 text-sm mt-1">{status ? `No ${status.toLowerCase()} appointments` : 'Book your first appointment'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {appointments.map((a, i) => (
              <motion.div key={a.id} layout initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,scale:0.95 }}
                transition={{ delay: i*0.03 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-all">
                {/* Status + Code */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">{a.appointmentCode}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[a.appointmentStatus] ?? 'bg-slate-100 text-slate-600'}`}>
                    {a.appointmentStatus}
                  </span>
                </div>
                {/* Patient & Doctor */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <User size={13} className="text-slate-400 flex-shrink-0"/>
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {a.patient?.firstName} {a.patient?.lastName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stethoscope size={13} className="text-slate-400 flex-shrink-0"/>
                    <p className="text-sm text-slate-600 truncate">
                      Dr. {a.doctor?.firstName} {a.doctor?.lastName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={13} className="text-slate-400 flex-shrink-0"/>
                    <p className="text-xs text-slate-500">
                      {a.appointmentDate} • {a.startTime}{a.endTime ? ` – ${a.endTime}` : ''}
                    </p>
                  </div>
                  {a.appointmentType && (
                    <span className="inline-block text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">{a.appointmentType}</span>
                  )}
                  {a.reason && <p className="text-xs text-slate-500 italic truncate">"{a.reason}"</p>}
                </div>
                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t border-slate-100">
                  <button onClick={() => setViewAppt(a)}
                    className="flex-1 flex items-center justify-center gap-1 text-xs py-2 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors font-medium">
                    <Eye size={12}/> View
                  </button>
                  <button onClick={() => setStatusAppt(a)}
                    className="flex-1 flex items-center justify-center gap-1 text-xs py-2 bg-violet-50 text-violet-700 rounded-xl hover:bg-violet-100 transition-colors font-medium">
                    <CheckCircle size={12}/> Status
                  </button>
                  <button onClick={() => setDeleteAppt(a)}
                    className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors">
                    <Trash2 size={12}/>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Pagination */}
      {totalPgs > 1 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <button onClick={() => setPage(p => Math.max(0,p-1))} disabled={page===0}
            className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50 transition-colors"><ChevronLeft size={16}/></button>
          <span className="text-sm text-slate-500">Page {page+1} of {totalPgs}</span>
          <button onClick={() => setPage(p => Math.min(totalPgs-1,p+1))} disabled={page>=totalPgs-1}
            className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50 transition-colors"><ChevronRight size={16}/></button>
        </div>
      )}

      {/* Modals */}
      {showBook && <BookModal onClose={() => setShowBook(false)} onSaved={handleSaved}/>}
      {statusAppt && <StatusModal appt={statusAppt} onClose={() => setStatusAppt(null)} onSaved={handleSaved}/>}
      {deleteAppt && (
        <DeleteConfirmDialog title="Cancel Appointment"
          message={`Cancel appointment ${deleteAppt.appointmentCode}? This cannot be undone.`}
          onConfirm={handleDelete} onCancel={() => setDeleteAppt(null)}/>
      )}
      {viewAppt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">Appointment Detail</h3>
              <button onClick={() => setViewAppt(null)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X size={18}/></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Code',        viewAppt.appointmentCode],
                ['Status',      viewAppt.appointmentStatus],
                ['Date',        viewAppt.appointmentDate],
                ['Time',        `${viewAppt.startTime}${viewAppt.endTime ? ` – ${viewAppt.endTime}` : ''}`],
                ['Patient',     `${viewAppt.patient?.firstName} ${viewAppt.patient?.lastName}`],
                ['Patient ID',  viewAppt.patient?.patientCode],
                ['Doctor',      `Dr. ${viewAppt.doctor?.firstName} ${viewAppt.doctor?.lastName}`],
                ['Type',        viewAppt.appointmentType ?? '—'],
                ['Fee',         viewAppt.consultationFee ? `₹${viewAppt.consultationFee}` : '—'],
                ['Payment',     viewAppt.paymentStatus ?? '—'],
              ].map(([k,v]) => (
                <div key={k} className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-0.5">{k}</p>
                  <p className="text-sm font-medium text-slate-800 truncate">{v}</p>
                </div>
              ))}
            </div>
            {viewAppt.reason    && <div className="mt-3 p-3 bg-blue-50 rounded-xl"><p className="text-xs text-blue-500 mb-0.5">Reason</p><p className="text-sm text-slate-700">{viewAppt.reason}</p></div>}
            {viewAppt.diagnosis && <div className="mt-3 p-3 bg-green-50 rounded-xl"><p className="text-xs text-green-600 mb-0.5">Diagnosis</p><p className="text-sm text-slate-700">{viewAppt.diagnosis}</p></div>}
            <button onClick={() => setViewAppt(null)} className="w-full mt-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors">Close</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
