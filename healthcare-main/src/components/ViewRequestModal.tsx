import { motion } from 'motion/react';
import {
  Eye,
  X,
  User,
  Phone,
  MapPin,
  Navigation,
  Clock,
  Ambulance,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface AmbulanceRequest {
  id: number;
  requestId: string;
  patientName: string;
  phone: string;
  pickupLocation: string;
  destination: string;
  requestTime: string;
  assignedVehicle?: string;
  status: 'Pending' | 'Assigned' | 'En Route' | 'Completed' | 'Cancelled';
  priority: 'Emergency' | 'Urgent' | 'Normal';
  distance: string;
}

interface ViewRequestModalProps {
  request: AmbulanceRequest;
  onClose: () => void;
}

export function ViewRequestModal({ request, onClose }: ViewRequestModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl modal-scrollbar"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-amber-500 to-orange-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Eye size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Request Details</h2>
                <p className="text-white/80 text-sm">{request.requestId}</p>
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
          {/* Status & Priority */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <AlertCircle size={20} className="text-amber-600" />
              Request Status
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Status</label>
                <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl">
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm ${
                    request.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    request.status === 'En Route' ? 'bg-blue-100 text-blue-700' :
                    request.status === 'Assigned' ? 'bg-cyan-100 text-cyan-700' :
                    request.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {request.status === 'Completed' && <CheckCircle size={16} />}
                    {request.status === 'En Route' && <Navigation size={16} />}
                    {request.status === 'Assigned' && <Ambulance size={16} />}
                    {request.status === 'Pending' && <Clock size={16} />}
                    {request.status}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Priority Level</label>
                <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl">
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm ${
                    request.priority === 'Emergency' ? 'bg-red-100 text-red-700' :
                    request.priority === 'Urgent' ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {request.priority}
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
                  value={request.patientName}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Contact Number</label>
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl">
                  <Phone size={18} className="text-slate-400" />
                  <input
                    type="text"
                    value={request.phone}
                    readOnly
                    className="flex-1 bg-transparent text-slate-700 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-purple-600" />
              Location Details
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Pickup Location</label>
                <input
                  type="text"
                  value={request.pickupLocation}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Destination</label>
                <input
                  type="text"
                  value={request.destination}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Distance</label>
                <input
                  type="text"
                  value={request.distance}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Time & Vehicle Assignment */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-blue-600" />
              Additional Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Request Time</label>
                <input
                  type="text"
                  value={request.requestTime}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Assigned Vehicle</label>
                <input
                  type="text"
                  value={request.assignedVehicle || 'Not Assigned'}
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
