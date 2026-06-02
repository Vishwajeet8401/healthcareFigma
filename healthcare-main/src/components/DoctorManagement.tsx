import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UserCheck, Plus, Search, Filter, Calendar, Clock, Phone, Mail,
  Award, Users, Star, Edit, Eye, Trash2, CheckCircle, XCircle,
  Stethoscope, GraduationCap, DollarSign, X, AlertCircle, Loader2, RefreshCw
} from 'lucide-react';
import { useApi, useMutation } from '../hooks/useApi';
import { doctorApi, Doctor } from '../api';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';

// ─── Add/Edit Doctor Modal ────────────────────────────────
function DoctorFormModal({
  doctor, onClose, onSaved,
}: {
  doctor: Doctor | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEdit = !!doctor;
  const [form, setForm] = useState({
    firstName:            doctor?.firstName            ?? '',
    lastName:             doctor?.lastName             ?? '',
    email:                doctor?.email                ?? '',
    phone:                doctor?.phone                ?? '',
    specialization:       doctor?.specialization       ?? '',
    qualification:        doctor?.qualification        ?? '',
    experienceYears:      doctor?.experienceYears      ?? 0,
    consultationFee:      doctor?.consultationFee      ?? 0,
    department:           doctor?.department           ?? '',
    registrationNumber:   doctor?.registrationNumber   ?? '',
    bio:                  doctor?.bio                  ?? '',
    password:             '',
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.specialization) {
      setError('First name and specialization are required.');
      return;
    }
    setError('');
    setSaving(true);
    try {
      if (isEdit) {
        await doctorApi.update(doctor!.id, form);
      } else {
        await doctorApi.create(form);
      }
      onSaved();
    } catch (err: any) {
      setError(err.message ?? 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const field = (label: string, key: keyof typeof form, type = 'text', required = false) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={String(form[key])}
        onChange={set(key)}
        disabled={saving}
        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 text-sm"
      />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-t-3xl flex items-center justify-between">
          <h2 className="text-xl text-white font-semibold">
            {isEdit ? 'Edit Doctor' : 'Add New Doctor'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl">
            <X size={22} className="text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              <AlertCircle size={16} />{error}
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            {field('First Name',  'firstName',  'text', true)}
            {field('Last Name',   'lastName')}
            {field('Email',       'email',  'email', !isEdit)}
            {field('Phone',       'phone',  'tel')}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {field('Specialization',     'specialization',     'text', true)}
            {field('Qualification',      'qualification')}
            {field('Experience (years)', 'experienceYears',    'number')}
            {field('Consultation Fee ₹', 'consultationFee',    'number')}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {field('Department',          'department')}
            {field('Registration No.',    'registrationNumber')}
          </div>
          {!isEdit && field('Password (default: Doctor@123)', 'password', 'password')}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
            <textarea
              value={form.bio}
              onChange={set('bio')}
              rows={3}
              disabled={saving}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 text-sm resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors text-sm font-medium">
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 text-sm font-medium">
              {saving ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : (isEdit ? 'Update Doctor' : 'Add Doctor')}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────
export function DoctorManagement() {
  const [search,      setSearch]      = useState('');
  const [page,        setPage]        = useState(0);
  const [size, setSize] = useState(12);
  const [showAdd,     setShowAdd]     = useState(false);
  const [editDoctor,  setEditDoctor]  = useState<Doctor | null>(null);
  const [deleteDoc,   setDeleteDoc]   = useState<Doctor | null>(null);
  const [viewDoctor,  setViewDoctor]  = useState<Doctor | null>(null);

  const { data, loading, error, refetch } = useApi(
    () => doctorApi.getAll({ page, size, search }),
    [page, search, size]
  );

  const doctors  = data?.content ?? [];
  const total    = data?.totalElements ?? 0;
  const totalPgs = data?.totalPages ?? 1;

  const handleSaved = () => {
    setShowAdd(false);
    setEditDoctor(null);
    refetch();
  };

  const handleDelete = async () => {
    if (!deleteDoc) return;
    try {
      await doctorApi.delete(deleteDoc.id);
      setDeleteDoc(null);
      refetch();
    } catch (e: any) {
      alert(e.message ?? 'Delete failed');
    }
  };

  // Debounce search
  const handleSearch = useCallback((val: string) => {
    setSearch(val);
    setPage(0);
  }, []);

  return (
    <div className="p-6 lg:p-8 min-h-full">
      {/* Header */}
      <motion.div className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <UserCheck size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Doctor Management</h1>
            <p className="text-slate-500 text-sm">{total} doctors registered</p>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg shadow-purple-500/30 font-medium">
          <Plus size={20} /> Add Doctor
        </motion.button>
      </motion.div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          placeholder="Search by name, specialization, department..."
          value={search}
          onChange={e => handleSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 shadow-sm"
        />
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

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6 text-red-700">
          <AlertCircle size={18} />
          <span className="text-sm">{error}</span>
          <button onClick={refetch} className="ml-auto flex items-center gap-1 text-xs underline">
            <RefreshCw size={12} /> Retry
          </button>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-slate-200 rounded-2xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 rounded" />
                <div className="h-3 bg-slate-200 rounded w-4/5" />
              </div>
            </div>
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-20">
          <UserCheck size={48} className="text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">No doctors found</p>
          <p className="text-slate-400 text-sm mt-1">
            {search ? 'Try a different search term' : 'Add your first doctor to get started'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {doctors.map((doctor, idx) => (
              <motion.div
                key={doctor.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.04 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-all group"
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0">
                      <span className="text-white text-lg font-bold">
                        {doctor.firstName[0]}{doctor.lastName?.[0] ?? ''}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm leading-tight">{doctor.fullName}</h3>
                      <p className="text-purple-600 text-xs font-medium mt-0.5">{doctor.specialization}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    doctor.status === 'A'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {doctor.status === 'A' ? 'Active' : 'Inactive'}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-5">
                  {doctor.qualification && (
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <GraduationCap size={13} className="text-slate-400" />
                      <span>{doctor.qualification}</span>
                    </div>
                  )}
                  {doctor.email && (
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Mail size={13} className="text-slate-400" />
                      <span className="truncate">{doctor.email}</span>
                    </div>
                  )}
                  {doctor.phone && (
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Phone size={13} className="text-slate-400" />
                      <span>{doctor.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <DollarSign size={13} className="text-slate-400" />
                    <span>₹{doctor.consultationFee?.toLocaleString()} / consultation</span>
                  </div>
                  {(doctor.experienceYears ?? 0) > 0 && (
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Award size={13} className="text-slate-400" />
                      <span>{doctor.experienceYears} yrs experience</span>
                    </div>
                  )}
                  {doctor.branchName && (
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Users size={13} className="text-slate-400" />
                      <span>{doctor.branchName}</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-slate-100">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setViewDoctor(doctor)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-medium hover:bg-blue-100 transition-colors">
                    <Eye size={14} /> View
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setEditDoctor(doctor)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-amber-50 text-amber-700 rounded-xl text-xs font-medium hover:bg-amber-100 transition-colors">
                    <Edit size={14} /> Edit
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setDeleteDoc(doctor)}
                    className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors">
                    <Trash2 size={14} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Pagination */}
      {totalPgs > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-colors">
            Previous
          </button>
          <span className="px-4 py-2 text-sm text-slate-500">
            Page {page + 1} of {totalPgs}
          </span>
          <button onClick={() => setPage(p => Math.min(totalPgs - 1, p + 1))} disabled={page >= totalPgs - 1}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-colors">
            Next
          </button>
        </div>
      )}

      {/* Modals */}
      {(showAdd || editDoctor) && (
        <DoctorFormModal
          doctor={editDoctor}
          onClose={() => { setShowAdd(false); setEditDoctor(null); }}
          onSaved={handleSaved}
        />
      )}

      {deleteDoc && (
        <DeleteConfirmDialog
          title="Delete Doctor"
          message={`Are you sure you want to remove Dr. ${deleteDoc.fullName}? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteDoc(null)}
        />
      )}

      {/* View modal */}
      {viewDoctor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-t-3xl flex items-center justify-between">
              <h2 className="text-xl text-white font-semibold">Doctor Profile</h2>
              <button onClick={() => setViewDoctor(null)} className="p-2 hover:bg-white/20 rounded-xl">
                <X size={22} className="text-white" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">
                    {viewDoctor.firstName[0]}{viewDoctor.lastName?.[0] ?? ''}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{viewDoctor.fullName}</h3>
                  <p className="text-purple-600 font-medium">{viewDoctor.specialization}</p>
                  <p className="text-slate-500 text-sm">{viewDoctor.qualification}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Email', viewDoctor.email],
                  ['Phone', viewDoctor.phone],
                  ['Department', viewDoctor.department],
                  ['Experience', `${viewDoctor.experienceYears} years`],
                  ['Consultation Fee', `₹${viewDoctor.consultationFee}`],
                  ['Branch', viewDoctor.branchName],
                  ['Reg. No.', viewDoctor.registrationNumber],
                  ['Status', viewDoctor.status === 'A' ? 'Active' : 'Inactive'],
                ].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 mb-0.5">{k}</p>
                    <p className="text-sm font-medium text-slate-800">{v}</p>
                  </div>
                ))}
              </div>
              {viewDoctor.bio && (
                <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Bio</p>
                  <p className="text-sm text-slate-700">{viewDoctor.bio}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
