import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  X,
  Clock,
  CheckCircle
} from 'lucide-react';

interface Campaign {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  color: string;
}

interface RescheduleCampaignModalProps {
  campaign: Campaign;
  onClose: () => void;
  onReschedule: () => void;
}

export function RescheduleCampaignModal({ campaign, onClose, onReschedule }: RescheduleCampaignModalProps) {
  const [formData, setFormData] = useState({
    startDate: campaign.startDate,
    endDate: campaign.endDate
  });

  const handleReschedule = () => {
    console.log('Rescheduling campaign:', formData);
    onReschedule();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl"
      >
        {/* Header */}
        <div className={`bg-gradient-to-r ${campaign.color} p-6 rounded-t-3xl`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Calendar size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Reschedule Campaign</h2>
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
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-blue-600" />
              New Schedule
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">New Start Date *</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">New End Date *</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Current Schedule Display */}
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-sm text-slate-600 mb-2">Current Schedule:</p>
              <p className="text-sm text-slate-900">
                {campaign.startDate} - {campaign.endDate}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 rounded-b-3xl">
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
              onClick={handleReschedule}
              className={`flex-1 px-6 py-3 bg-gradient-to-r ${campaign.color} text-white rounded-xl shadow-lg`}
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Reschedule
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
