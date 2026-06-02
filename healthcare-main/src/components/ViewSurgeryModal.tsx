import { motion } from 'motion/react';
import {
  Activity,
  Calendar,
  Clock,
  User,
  CheckCircle,
  AlertCircle,
  Eye,
  X,
  Stethoscope,
  Building2
} from 'lucide-react';
import { formatNumber } from '../utils/formatCurrency';

interface Surgery {
  id: number;
  surgeryId: string;
  patientName: string;
  surgeryType: string;
  surgeon: string;
  anesthetist: string;
  theaterNo: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  cost: number;
}

interface ViewSurgeryModalProps {
  surgery: Surgery;
  onClose: () => void;
}

export function ViewSurgeryModal({ surgery, onClose }: ViewSurgeryModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl modal-scrollbar"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-indigo-500 to-purple-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Eye size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">View Surgery</h2>
                <p className="text-white/80 text-sm">{surgery.surgeryId}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30"
            >
              <X size={24} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Surgery Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Activity size={20} className="text-indigo-600" />
              Surgery Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Surgery ID</label>
                <input
                  type="text"
                  value={surgery.surgeryId}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Status</label>
                <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl">
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm ${
                    surgery.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                    surgery.status === 'In Progress' ? 'bg-amber-100 text-amber-700' :
                    surgery.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {surgery.status === 'Scheduled' && <Clock size={16} />}
                    {surgery.status === 'In Progress' && <Activity size={16} />}
                    {surgery.status === 'Completed' && <CheckCircle size={16} />}
                    {surgery.status === 'Cancelled' && <AlertCircle size={16} />}
                    {surgery.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <User size={20} className="text-indigo-600" />
              Patient Information
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Patient Name</label>
                <input
                  type="text"
                  value={surgery.patientName}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Surgery Type</label>
                <input
                  type="text"
                  value={surgery.surgeryType}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Medical Team */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Stethoscope size={20} className="text-purple-600" />
              Medical Team
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Surgeon</label>
                <input
                  type="text"
                  value={surgery.surgeon}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Anesthetist</label>
                <input
                  type="text"
                  value={surgery.anesthetist}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Schedule Details */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Calendar size={20} className="text-blue-600" />
              Schedule Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Theater Number</label>
                <input
                  type="text"
                  value={surgery.theaterNo}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Expected Duration</label>
                <input
                  type="text"
                  value={surgery.duration}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Scheduled Date</label>
                <input
                  type="date"
                  value={surgery.scheduledDate}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Scheduled Time</label>
                <input
                  type="text"
                  value={surgery.scheduledTime}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Financial Details */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Building2 size={20} className="text-emerald-600" />
              Financial Details
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Estimated Cost</label>
                <input
                  type="text"
                  value={`₹${formatNumber(surgery.cost)}`}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-6 border-t border-slate-200 rounded-b-3xl">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="w-full px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
          >
            Close
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
