import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Edit, X, CheckCircle, User, FileText, Calendar, Building } from 'lucide-react';

interface LabWork {
  id: number;
  patient: string;
  lab: string;
  workType: string;
  sentDate: string;
  expectedDate: string;
  status: string;
  branch: string;
}

interface EditLabWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedWork: LabWork) => void;
  work: LabWork | null;
  laboratories: Array<{ id: number; name: string; specialization: string }>;
}

export function EditLabWorkModal({ isOpen, onClose, onSave, work, laboratories }: EditLabWorkModalProps) {
  const [formData, setFormData] = useState({
    patient: '',
    lab: '',
    workType: '',
    sentDate: '',
    expectedDate: '',
    status: '',
    branch: ''
  });

  useEffect(() => {
    if (work) {
      setFormData({
        patient: work.patient,
        lab: work.lab,
        workType: work.workType,
        sentDate: work.sentDate,
        expectedDate: work.expectedDate,
        status: work.status,
        branch: work.branch
      });
    }
  }, [work]);

  const handleSubmit = () => {
    if (work) {
      onSave({
        ...work,
        ...formData
      });
    }
  };

  if (!isOpen || !work) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-500 to-cyan-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Edit size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Edit Lab Work</h2>
                <p className="text-white/80 text-sm">Update lab work information</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <X size={24} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Patient Name */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Patient Name *</label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={formData.patient}
                onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                placeholder="Enter patient name"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Laboratory Selection */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Laboratory *</label>
            <select
              value={formData.lab}
              onChange={(e) => setFormData({ ...formData, lab: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">Select laboratory</option>
              {laboratories.map((lab) => (
                <option key={lab.id} value={lab.name}>{lab.name} - {lab.specialization}</option>
              ))}
            </select>
          </div>

          {/* Work Type */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Work Type *</label>
            <div className="relative">
              <FileText size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={formData.workType}
                onChange={(e) => setFormData({ ...formData, workType: e.target.value })}
                placeholder="e.g., Crown - Molar #16"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-600 mb-2">Sent Date *</label>
              <div className="relative">
                <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  value={formData.sentDate}
                  onChange={(e) => setFormData({ ...formData, sentDate: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Expected Return Date *</label>
              <div className="relative">
                <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  value={formData.expectedDate}
                  onChange={(e) => setFormData({ ...formData, expectedDate: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Status *</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">Select status</option>
              <option value="sent">Sent</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
              <option value="received">Received</option>
            </select>
          </div>

          {/* Branch */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Branch *</label>
            <div className="relative">
              <Building size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Select branch</option>
                <option value="Main Branch">Main Branch</option>
                <option value="Northside">Northside</option>
                <option value="Eastside">Eastside</option>
                <option value="Westside">Westside</option>
              </select>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-6 rounded-b-3xl border-t border-slate-200">
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Save Changes
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
