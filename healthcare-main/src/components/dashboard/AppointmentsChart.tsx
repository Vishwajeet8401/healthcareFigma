import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar } from 'lucide-react';

const data = [
  { day: 'Mon', appointments: 45, completed: 38, cancelled: 7 },
  { day: 'Tue', appointments: 52, completed: 48, cancelled: 4 },
  { day: 'Wed', appointments: 48, completed: 42, cancelled: 6 },
  { day: 'Thu', appointments: 61, completed: 55, cancelled: 6 },
  { day: 'Fri', appointments: 55, completed: 50, cancelled: 5 },
  { day: 'Sat', appointments: 67, completed: 62, cancelled: 5 },
  { day: 'Sun', appointments: 38, completed: 35, cancelled: 3 },
];

export function AppointmentsChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-slate-900 text-xl mb-1">Weekly Appointments</h3>
          <p className="text-slate-500 text-sm">Appointments overview for this week</p>
        </div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"
        >
          <Calendar size={24} className="text-white" />
        </motion.div>
      </div>

      <div className="h-64 min-h-[256px]">
        <ResponsiveContainer width="100%" height={256}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="day" 
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="circle"
            />
            <Bar 
              dataKey="completed" 
              fill="#3b82f6" 
              radius={[8, 8, 0, 0]}
              animationDuration={1000}
            />
            <Bar 
              dataKey="cancelled" 
              fill="#ef4444" 
              radius={[8, 8, 0, 0]}
              animationDuration={1000}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-slate-600">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-sm text-slate-600">Cancelled</span>
        </div>
      </div>
    </motion.div>
  );
}