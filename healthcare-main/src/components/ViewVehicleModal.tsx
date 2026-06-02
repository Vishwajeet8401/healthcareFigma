import { motion } from 'motion/react';
import {
  Eye,
  X,
  Ambulance,
  User,
  MapPin,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

interface AmbulanceVehicle {
  id: number;
  vehicleNo: string;
  type: 'Basic' | 'Advanced' | 'ICU';
  driver: string;
  paramedic: string;
  status: 'Available' | 'On Trip' | 'Maintenance' | 'Off Duty';
  location: string;
}

interface ViewVehicleModalProps {
  vehicle: AmbulanceVehicle;
  onClose: () => void;
}

export function ViewVehicleModal({ vehicle, onClose }: ViewVehicleModalProps) {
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
                <h2 className="text-2xl text-white">Vehicle Details</h2>
                <p className="text-white/80 text-sm">{vehicle.vehicleNo}</p>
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
          {/* Vehicle Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Ambulance size={20} className="text-amber-600" />
              Vehicle Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Vehicle Number</label>
                <input
                  type="text"
                  value={vehicle.vehicleNo}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Vehicle Type</label>
                <input
                  type="text"
                  value={vehicle.type}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Status */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle size={20} className="text-green-600" />
              Current Status
            </h3>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Status</label>
              <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl">
                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm ${
                  vehicle.status === 'Available' ? 'bg-green-100 text-green-700' :
                  vehicle.status === 'On Trip' ? 'bg-blue-100 text-blue-700' :
                  vehicle.status === 'Maintenance' ? 'bg-orange-100 text-orange-700' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  {vehicle.status === 'Available' && <CheckCircle size={16} />}
                  {vehicle.status === 'On Trip' && <Clock size={16} />}
                  {vehicle.status === 'Maintenance' && <AlertCircle size={16} />}
                  {vehicle.status}
                </span>
              </div>
            </div>
          </div>

          {/* Staff Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <User size={20} className="text-purple-600" />
              Staff Assignment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Driver</label>
                <input
                  type="text"
                  value={vehicle.driver}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Paramedic</label>
                <input
                  type="text"
                  value={vehicle.paramedic}
                  readOnly
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-blue-600" />
              Location
            </h3>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Current Location</label>
              <input
                type="text"
                value={vehicle.location}
                readOnly
                className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 cursor-not-allowed"
              />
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
