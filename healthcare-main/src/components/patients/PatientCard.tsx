import { motion } from 'motion/react';
import { Phone, Mail, Calendar, DollarSign, Edit, AlertCircle, Eye, Trash2 } from 'lucide-react';

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  lastVisit: string;
  nextAppointment: string | null;
  status: string;
  pendingBills: number;
  treatments: number;
}

interface PatientCardProps {
  patient: Patient;
  index: number;
  onViewDetails: (patient: Patient) => void;
  onEdit?: (patient: Patient) => void;
  onDelete?: (patient: Patient) => void;
}

export function PatientCard({ patient, index, onViewDetails, onEdit, onDelete }: PatientCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 hover:shadow-2xl transition-all cursor-pointer overflow-hidden relative group"
      onClick={() => onViewDetails(patient)}
    >
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Patient Avatar and Info */}
      <div className="flex items-start gap-4 mb-4 relative z-10">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg flex-shrink-0">
          {patient.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-lg text-slate-900 truncate pr-2">{patient.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs whitespace-nowrap flex-shrink-0 ${
              patient.status === 'active'
                ? 'bg-green-100 text-green-700'
                : 'bg-slate-100 text-slate-600'
            }`}>
              {patient.status}
            </span>
          </div>
          <p className="text-slate-600 text-sm">{patient.age} years • {patient.gender}</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-2 mb-4 relative z-10">
        <div className="flex items-center gap-2 text-slate-600 text-sm">
          <Phone size={16} className="text-purple-500" />
          <span>{patient.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600 text-sm">
          <Mail size={16} className="text-purple-500" />
          <span className="truncate">{patient.email}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4 relative z-10">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-3 border border-purple-100">
          <p className="text-xs text-slate-600 mb-1">Last Visit</p>
          <p className="text-sm text-slate-900">{new Date(patient.lastVisit).toLocaleDateString()}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-3 border border-blue-100">
          <p className="text-xs text-slate-600 mb-1">Treatments</p>
          <p className="text-sm text-slate-900">{patient.treatments} total</p>
        </div>
      </div>

      {/* Next Appointment */}
      {patient.nextAppointment && (
        <div className="bg-blue-50 rounded-xl p-3 mb-4 relative z-10 border border-blue-100">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-blue-600" />
            <div>
              <p className="text-xs text-slate-600">Next Appointment</p>
              <p className="text-sm text-blue-600">{new Date(patient.nextAppointment).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Pending Bills Alert */}
      {patient.pendingBills > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-orange-50 rounded-xl p-3 mb-4 relative z-10 border border-orange-100"
        >
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-orange-600" />
            <div>
              <p className="text-xs text-slate-600">Pending Bills</p>
              <p className="text-sm text-orange-600">₹{patient.pendingBills.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex gap-2 relative z-10">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(patient);
          }}
          title="View Details"
          className="flex-1 flex items-center justify-center p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          <Eye size={18} className="text-white" />
        </motion.button>
        {onEdit && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(patient);
            }}
            title="Edit Patient"
            className="flex-1 flex items-center justify-center p-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <Edit size={18} className="text-white" />
          </motion.button>
        )}
        {onDelete && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(patient);
            }}
            title="Delete Patient"
            className="flex-1 flex items-center justify-center p-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <Trash2 size={18} className="text-white" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}