import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, LucideIcon } from 'lucide-react';

interface Stat {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: LucideIcon;
  gradient: string;
  bgGradient: string;
}

interface StatsCardProps {
  stat: Stat;
  index: number;
}

export function StatsCard({ stat, index }: StatsCardProps) {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-white/50`}
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={`w-full h-full bg-gradient-to-br ${stat.gradient} rounded-full blur-2xl`}
        />
      </div>

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}
        >
          <Icon size={24} className="text-white" />
        </motion.div>

        {/* Stats */}
        <p className="text-slate-600 text-sm mb-1">{stat.title}</p>
        <h3 className="text-3xl text-slate-900 mb-2">{stat.value}</h3>

        {/* Change Indicator */}
        <div className="flex items-center gap-1">
          {stat.isPositive ? (
            <ArrowUpRight size={16} className="text-green-600" />
          ) : (
            <ArrowDownRight size={16} className="text-red-600" />
          )}
          <span className={`text-sm ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {stat.change}
          </span>
          <span className="text-slate-500 text-sm ml-1">vs last month</span>
        </div>
      </div>

      {/* Animated Border */}
      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
      />
    </motion.div>
  );
}
