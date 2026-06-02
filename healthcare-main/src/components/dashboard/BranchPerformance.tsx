import { motion } from 'motion/react';
import { Building2, TrendingUp, Users, DollarSign } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const branches = [
  { 
    name: 'Main Branch - Downtown', 
    revenue: formatCurrency(456780), 
    patients: 456, 
    growth: 12.5, 
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-50 to-cyan-50'
  },
  { 
    name: 'Branch 2 - Northside', 
    revenue: formatCurrency(389450), 
    patients: 382, 
    growth: 8.3, 
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-50 to-pink-50'
  },
  { 
    name: 'Branch 3 - Eastside', 
    revenue: formatCurrency(298340), 
    patients: 298, 
    growth: 5.7, 
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-50 to-emerald-50'
  },
  { 
    name: 'Branch 4 - Westside', 
    revenue: formatCurrency(201320), 
    patients: 212, 
    growth: 3.2, 
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-50 to-red-50'
  },
];

export function BranchPerformance() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/50"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30"
        >
          <Building2 size={24} className="text-white" />
        </motion.div>
        <div>
          <h3 className="text-slate-900 text-xl">Branch Performance</h3>
          <p className="text-slate-500 text-sm">Monthly overview across all locations</p>
        </div>
      </div>

      <div className="space-y-4">
        {branches.map((branch, index) => (
          <motion.div
            key={branch.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.02, x: 4 }}
            className={`relative overflow-hidden bg-gradient-to-r ${branch.bgColor} rounded-xl p-4 border border-slate-200/50 cursor-pointer group`}
          >
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className={`w-full h-full bg-gradient-to-br ${branch.color} rounded-full blur-2xl`}
              />
            </div>

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${branch.color} rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow`}>
                    <Building2 size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-slate-900">{branch.name}</h4>
                    <div className="flex items-center gap-1 text-green-600 text-sm">
                      <TrendingUp size={14} />
                      <span>{branch.growth}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/60 rounded-lg flex items-center justify-center">
                    <DollarSign size={16} className="text-slate-700" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs">Revenue</p>
                    <p className="text-slate-900">{branch.revenue}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/60 rounded-lg flex items-center justify-center">
                    <Users size={16} className="text-slate-700" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs">Patients</p>
                    <p className="text-slate-900">{branch.patients}</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(branch.patients / 500) * 100}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                    className={`h-full bg-gradient-to-r ${branch.color} rounded-full`}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}