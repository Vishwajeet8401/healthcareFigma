import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Plus,
  X,
  Ambulance,
  User,
  MapPin,
  CheckCircle
} from 'lucide-react';

interface AddVehicleModalProps {
  onClose: () => void;
  onAdd: () => void;
}

export function AddVehicleModal({ onClose, onAdd }: AddVehicleModalProps) {
  const [formData, setFormData] = useState({
    vehicleNo: '',
    type: '' as 'Basic' | 'Advanced' | 'ICU' | '',
    driver: '',
    paramedic: '',
    status: 'Available' as 'Available' | 'On Trip' | 'Maintenance' | 'Off Duty',
    location: ''
  });

  const handleSubmit = () => {
    // Validation
    if (!formData.vehicleNo || !formData.type || !formData.driver || !formData.paramedic || !formData.location) {
      alert('Please fill all required fields');
      return;
    }
    
    console.log('Adding vehicle:', formData);
    onAdd();
    onClose();
  };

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
                <Plus size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Add New Vehicle</h2>
                <p className="text-white/80 text-sm">Register ambulance to fleet</p>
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

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Vehicle Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Ambulance size={20} className="text-amber-600" />
              Vehicle Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Vehicle Number *</label>
                <input
                  type="text"
                  value={formData.vehicleNo}
                  onChange={(e) => setFormData({...formData, vehicleNo: e.target.value})}
                  placeholder="e.g., AMB-105"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Vehicle Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as typeof formData.type})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="">Select Type</option>
                  <option value="Basic">Basic</option>
                  <option value="Advanced">Advanced</option>
                  <option value="ICU">ICU</option>
                </select>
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
                <label className="block text-sm text-slate-600 mb-2">Driver Name *</label>
                <input
                  type="text"
                  value={formData.driver}
                  onChange={(e) => setFormData({...formData, driver: e.target.value})}
                  placeholder="Enter driver name"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Paramedic Name *</label>
                <input
                  type="text"
                  value={formData.paramedic}
                  onChange={(e) => setFormData({...formData, paramedic: e.target.value})}
                  placeholder="Enter paramedic name"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Status & Location */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-blue-600" />
              Status & Location
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as typeof formData.status})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Off Duty">Off Duty</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Current Location *</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="e.g., Main Hospital"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-6 border-t border-slate-200 rounded-b-3xl">
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl shadow-lg"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Add Vehicle
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
