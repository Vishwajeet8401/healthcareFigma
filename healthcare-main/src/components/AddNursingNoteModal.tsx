import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Edit, Calendar, Clock, User, Plus } from 'lucide-react';

interface AddNursingNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (note: {
    date: string;
    time: string;
    nurse: string;
    shift: string;
    notes: string;
    actionTaken: string;
  }) => void;
}

export function AddNursingNoteModal({ isOpen, onClose, onSubmit }: AddNursingNoteModalProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    nurse: '',
    shift: '',
    notes: '',
    actionTaken: ''
  });

  // Shifts management
  const [shifts, setShifts] = useState<string[]>([
    'Morning (7 AM - 3 PM)',
    'Evening (3 PM - 11 PM)',
    'Night (11 PM - 7 AM)'
  ]);
  const [showAddShiftModal, setShowAddShiftModal] = useState(false);
  const [newShift, setNewShift] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      nurse: '',
      shift: '',
      notes: '',
      actionTaken: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Edit size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Add Nursing Note</h2>
                <p className="text-teal-100 text-sm">Record patient observations and care</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all"
            >
              <X size={20} />
            </motion.button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2 flex items-center gap-2">
                  <Calendar size={16} className="text-teal-500" />
                  Date *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2 flex items-center gap-2">
                  <Clock size={16} className="text-teal-500" />
                  Time *
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Nurse and Shift */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2 flex items-center gap-2">
                  <User size={16} className="text-teal-500" />
                  Nurse Name *
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.nurse}
                  onChange={(e) => setFormData({ ...formData, nurse: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Shift *</label>
                <div className="flex gap-2">
                  <select
                    value={formData.shift}
                    onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
                    required
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select shift</option>
                    {shifts.map((shift) => (
                      <option key={shift} value={shift}>
                        {shift}
                      </option>
                    ))}
                  </select>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowAddShiftModal(true)}
                    className="px-4 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                    title="Add custom shift"
                  >
                    <Plus size={20} />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Nursing Notes */}
            <div>
              <label className="block text-sm text-slate-600 mb-2">Patient Observations & Notes *</label>
              <textarea
                placeholder="Document patient's condition, behavior, complaints, and any significant observations during your shift"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
              />
              <p className="text-xs text-slate-500 mt-2">
                Include vital signs observations, pain levels, mobility, intake/output, mood, etc.
              </p>
            </div>

            {/* Action Taken */}
            <div>
              <label className="block text-sm text-slate-600 mb-2">Actions Taken & Interventions *</label>
              <textarea
                placeholder="Document nursing interventions, medications administered, care provided, and patient's response"
                value={formData.actionTaken}
                onChange={(e) => setFormData({ ...formData, actionTaken: e.target.value })}
                required
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
              />
              <p className="text-xs text-slate-500 mt-2">
                Describe care interventions, patient education, notifications to doctors, etc.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-4 mt-8">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Add Note
              </span>
            </motion.button>
          </div>
        </form>

        {/* Add Shift Modal */}
        <AnimatePresence>
          {showAddShiftModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl shadow-2xl max-w-md w-full"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-4 sm:p-6 rounded-t-3xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0">
                        <Clock size={24} className="text-white sm:w-7 sm:h-7" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xl sm:text-2xl text-white truncate">Add Shift</h2>
                        <p className="text-teal-100 text-xs sm:text-sm truncate">Create a custom nursing shift</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowAddShiftModal(false)}
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all shrink-0"
                    >
                      <X size={20} />
                    </motion.button>
                  </div>
                </div>

                {/* Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newShift.trim()) {
                      setShifts([...shifts, newShift.trim()]);
                      setFormData({ ...formData, shift: newShift.trim() });
                      setNewShift('');
                      setShowAddShiftModal(false);
                    }
                  }}
                  className="p-4 sm:p-6"
                >
                  <div className="space-y-6">
                    {/* Shift Name */}
                    <div>
                      <label className="block text-sm text-slate-600 mb-2">Shift Name *</label>
                      <input
                        type="text"
                        placeholder="e.g., Afternoon (12 PM - 8 PM)"
                        value={newShift}
                        onChange={(e) => setNewShift(e.target.value)}
                        required
                        autoFocus
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex gap-4 mt-8">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowAddShiftModal(false)}
                      className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
                        Add Shift
                      </span>
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}