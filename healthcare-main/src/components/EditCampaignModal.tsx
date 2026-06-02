import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Edit,
  X,
  Calendar,
  Target,
  DollarSign,
  Users,
  CheckCircle,
  Megaphone
} from 'lucide-react';

interface Campaign {
  id: number;
  name: string;
  category: string;
  channelType: string;
  status: string;
  startDate: string;
  endDate: string;
  targetAudience: string;
  totalSent: number;
  opened: number;
  clicked: number;
  conversions: number;
  revenue: number;
  budget: number;
  color: string;
}

interface EditCampaignModalProps {
  campaign: Campaign;
  onClose: () => void;
  onUpdate: () => void;
  targetAudienceLists: Array<{ id: string; name: string; count: number }>;
}

export function EditCampaignModal({ campaign, onClose, onUpdate, targetAudienceLists }: EditCampaignModalProps) {
  const [formData, setFormData] = useState({
    name: campaign.name,
    category: campaign.category,
    channelType: campaign.channelType,
    status: campaign.status,
    startDate: campaign.startDate,
    endDate: campaign.endDate,
    targetAudience: campaign.targetAudience,
    budget: campaign.budget.toString()
  });

  const handleUpdate = () => {
    console.log('Updating campaign:', formData);
    onUpdate();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl modal-scrollbar"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Edit size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Edit Campaign</h2>
                <p className="text-white/80 text-sm">{campaign.name}</p>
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
          {/* Basic Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Megaphone size={20} className="text-orange-600" />
              Campaign Information
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Campaign Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option value="health-checkup">Health Checkup</option>
                    <option value="vaccination">Vaccination</option>
                    <option value="awareness">Awareness</option>
                    <option value="promotional">Promotional</option>
                    <option value="seasonal">Seasonal</option>
                    <option value="wellness">Wellness</option>
                    <option value="preventive">Preventive Care</option>
                    <option value="referral">Referral Program</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Status *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option value="active">Active</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="completed">Completed</option>
                    <option value="paused">Paused</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Channel & Timeline */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Calendar size={20} className="text-blue-600" />
              Channel & Timeline
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Channel Type *</label>
                <select
                  value={formData.channelType}
                  onChange={(e) => setFormData({...formData, channelType: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                >
                  <option value="Email">Email</option>
                  <option value="SMS">SMS</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Phone">Phone</option>
                  <option value="Email & SMS">Email & SMS</option>
                  <option value="SMS & WhatsApp">SMS & WhatsApp</option>
                  <option value="Email & Phone">Email & Phone</option>
                  <option value="Email & Social Media">Email & Social Media</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Budget (₹) *</label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Start Date *</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">End Date *</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-purple-600" />
              Target Audience
            </h3>
            <div>
              <label className="block text-sm text-slate-600 mb-2">Select Audience List *</label>
              <select
                value={formData.targetAudience}
                onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
              >
                {targetAudienceLists.map((list) => (
                  <option key={list.id} value={list.name}>
                    {list.name} ({list.count} contacts)
                  </option>
                ))}
              </select>
              <p className="mt-2 text-sm text-slate-500 flex items-center gap-2">
                <Users size={14} />
                Selected audience will receive campaign messages
              </p>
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
              onClick={handleUpdate}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Update Campaign
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
