import { motion } from 'motion/react';
import { Package, AlertTriangle, TrendingDown } from 'lucide-react';
import type { ViewType } from '../../App';

interface StockAlertsProps {
  setCurrentView: (view: ViewType) => void;
}

const stockAlerts = [
  { item: 'Surgical Gloves', stock: 45, minStock: 100, urgency: 'high' },
  { item: 'Dental Cement', stock: 78, minStock: 150, urgency: 'medium' },
  { item: 'Anesthetic', stock: 120, minStock: 200, urgency: 'medium' },
  { item: 'Face Masks', stock: 230, minStock: 500, urgency: 'low' },
];

export function StockAlerts({ setCurrentView }: StockAlertsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/50"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30"
        >
          <Package size={24} className="text-white" />
        </motion.div>
        <div>
          <h3 className="text-slate-900 text-xl">Stock Alerts</h3>
          <p className="text-slate-500 text-sm">Items running low</p>
        </div>
      </div>

      <div className="space-y-3">
        {stockAlerts.map((alert, index) => {
          const percentage = (alert.stock / alert.minStock) * 100;
          const urgencyColor = 
            alert.urgency === 'high' ? 'from-red-500 to-pink-500' :
            alert.urgency === 'medium' ? 'from-orange-500 to-yellow-500' :
            'from-blue-500 to-cyan-500';

          return (
            <motion.div
              key={alert.item}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-50 rounded-xl p-4 border border-slate-200/50 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {alert.urgency === 'high' && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <AlertTriangle size={16} className="text-red-500" />
                    </motion.div>
                  )}
                  <p className="text-slate-900">{alert.item}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  alert.urgency === 'high' ? 'bg-red-100 text-red-700' :
                  alert.urgency === 'medium' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {alert.urgency}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-600">Current Stock: {alert.stock}</span>
                <span className="text-slate-500">Min: {alert.minStock}</span>
              </div>

              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                  className={`h-full bg-gradient-to-r ${urgencyColor}`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
        onClick={() => setCurrentView('stock')}
      >
        View All Stock Items
      </motion.button>
    </motion.div>
  );
}