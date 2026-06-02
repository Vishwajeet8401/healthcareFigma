import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FlaskConical, X, CheckCircle, User, Phone, Mail, MapPin, Building, Star } from 'lucide-react';

interface Laboratory {
  id: number;
  name: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  specialization: string;
  rating: number;
  color: string;
  bgColor: string;
}

interface EditLaboratoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedLab: Laboratory) => void;
  laboratory: Laboratory | null;
}

export function EditLaboratoryModal({ isOpen, onClose, onSave, laboratory }: EditLaboratoryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    phone: '',
    email: '',
    address: '',
    specialization: '',
    rating: 4.5
  });

  useEffect(() => {
    if (laboratory) {
      setFormData({
        name: laboratory.name,
        contact: laboratory.contact,
        phone: laboratory.phone,
        email: laboratory.email,
        address: laboratory.address,
        specialization: laboratory.specialization,
        rating: laboratory.rating
      });
    }
  }, [laboratory]);

  const handleSubmit = () => {
    if (laboratory) {
      onSave({
        ...laboratory,
        ...formData
      });
    }
  };

  if (!isOpen || !laboratory) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <FlaskConical size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Edit Laboratory</h2>
                <p className="text-white/80 text-sm">Update laboratory information</p>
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
          {/* Lab Name */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Laboratory Name *</label>
            <div className="relative">
              <Building size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter laboratory name"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Specialization */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Specialization *</label>
            <select
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            >
              <option value="">Select specialization</option>
              <option value="Crowns & Bridges">Crowns & Bridges</option>
              <option value="Orthodontic Appliances">Orthodontic Appliances</option>
              <option value="Dentures & Implants">Dentures & Implants</option>
              <option value="Veneers & Cosmetic">Veneers & Cosmetic</option>
              <option value="Full Service">Full Service</option>
              <option value="Digital Dentistry">Digital Dentistry</option>
            </select>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-600 mb-2">Contact Person *</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  placeholder="Enter contact name"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Phone Number *</label>
              <div className="relative">
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 xxxxx xxxxx"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Email Address *</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contact@laboratory.com"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Laboratory Address *</label>
            <div className="relative">
              <MapPin size={18} className="absolute left-4 top-4 text-slate-400" />
              <textarea
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter complete address..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Rating</label>
            <div className="relative">
              <Star size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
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
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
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
