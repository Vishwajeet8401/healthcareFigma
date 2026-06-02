import { motion } from 'motion/react';
import {
  Eye,
  X,
  Calendar,
  Target,
  DollarSign,
  TrendingUp,
  Users,
  Mail,
  MessageSquare,
  Phone,
  CheckCircle,
  BarChart3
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

interface ViewCampaignModalProps {
  campaign: Campaign;
  onClose: () => void;
}

export function ViewCampaignModal({ campaign, onClose }: ViewCampaignModalProps) {
  const openRate = campaign.totalSent > 0 ? ((campaign.opened / campaign.totalSent) * 100).toFixed(1) : '0';
  const clickRate = campaign.totalSent > 0 ? ((campaign.clicked / campaign.totalSent) * 100).toFixed(1) : '0';
  const conversionRate = campaign.totalSent > 0 ? ((campaign.conversions / campaign.totalSent) * 100).toFixed(1) : '0';
  const roi = campaign.budget > 0 ? (((campaign.revenue / campaign.budget) * 100) - 100).toFixed(0) : '0';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl modal-scrollbar"
      >
        {/* Header */}
        <div className={`sticky top-0 z-10 bg-gradient-to-r ${campaign.color} p-6 rounded-t-3xl`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Eye size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">{campaign.name}</h2>
                <p className="text-white/80 text-sm">{campaign.channelType}</p>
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
          {/* Status & Timeline */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Calendar size={20} className="text-orange-600" />
              Campaign Timeline
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <label className="block text-sm text-slate-600 mb-2">Status</label>
                <span className={`inline-block px-4 py-2 rounded-lg text-sm ${
                  campaign.status === 'active' ? 'bg-green-100 text-green-700' :
                  campaign.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <label className="block text-sm text-slate-600 mb-2">Start Date</label>
                <p className="text-slate-900">{campaign.startDate}</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <label className="block text-sm text-slate-600 mb-2">End Date</label>
                <p className="text-slate-900">{campaign.endDate}</p>
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-purple-600" />
              Target Audience
            </h3>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
              <div className="flex items-center gap-2">
                <Users size={20} className="text-purple-600" />
                <p className="text-slate-900">{campaign.targetAudience}</p>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-600" />
              Campaign Performance
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <Mail size={24} className="mx-auto mb-2 text-blue-600" />
                <p className="text-2xl text-slate-900 mb-1">{campaign.totalSent}</p>
                <p className="text-xs text-slate-600">Total Sent</p>
              </div>
              <div className="text-center p-4 bg-green-50 border border-green-200 rounded-xl">
                <CheckCircle size={24} className="mx-auto mb-2 text-green-600" />
                <p className="text-2xl text-slate-900 mb-1">{campaign.opened}</p>
                <p className="text-xs text-slate-600">Opened</p>
              </div>
              <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-xl">
                <TrendingUp size={24} className="mx-auto mb-2 text-purple-600" />
                <p className="text-2xl text-slate-900 mb-1">{campaign.clicked}</p>
                <p className="text-xs text-slate-600">Clicked</p>
              </div>
              <div className="text-center p-4 bg-orange-50 border border-orange-200 rounded-xl">
                <Target size={24} className="mx-auto mb-2 text-orange-600" />
                <p className="text-2xl text-slate-900 mb-1">{campaign.conversions}</p>
                <p className="text-xs text-slate-600">Conversions</p>
              </div>
            </div>

            {/* Rates */}
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Open Rate</span>
                  <span className="text-sm text-green-700">{openRate}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                    style={{ width: `${openRate}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Click Rate</span>
                  <span className="text-sm text-purple-700">{clickRate}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                    style={{ width: `${clickRate}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Conversion Rate</span>
                  <span className="text-sm text-orange-700">{conversionRate}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full"
                    style={{ width: `${conversionRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Financial Performance */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <DollarSign size={20} className="text-green-600" />
              Financial Performance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <label className="block text-sm text-slate-600 mb-2">Revenue Generated</label>
                <p className="text-2xl text-green-700">₹{campaign.revenue.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <label className="block text-sm text-slate-600 mb-2">Campaign Budget</label>
                <p className="text-2xl text-blue-700">₹{campaign.budget.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                <label className="block text-sm text-slate-600 mb-2">ROI</label>
                <p className="text-2xl text-purple-700">{roi}%</p>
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
