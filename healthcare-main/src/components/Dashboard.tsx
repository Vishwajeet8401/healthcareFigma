import { motion } from 'motion/react';
import {
  Users, UserCheck, Calendar, Building2, CheckCircle,
  XCircle, Clock, TrendingUp, AlertCircle, RefreshCw, Loader2
} from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { dashboardApi } from '../api';
import { ViewType } from '../App';
import { RecentAppointments } from './dashboard/RecentAppointments';
import { AppointmentsChart }  from './dashboard/AppointmentsChart';
import { RevenueChart }       from './dashboard/RevenueChart';
import { StockAlerts }        from './dashboard/StockAlerts';

interface Props { setCurrentView?: (v: ViewType) => void; }

export function Dashboard({ setCurrentView }: Props) {
  const { data: stats, loading, error, refetch } = useApi(
    () => dashboardApi.getStats(), []
  );

  const kpis = stats ? [
    {
      label: 'Total Patients',
      value: stats.totalPatients.toLocaleString(),
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      bg: 'bg-blue-50',
      change: '+12%',
      positive: true,
      view: 'patients' as ViewType,
    },
    {
      label: 'Active Doctors',
      value: stats.totalDoctors.toLocaleString(),
      icon: UserCheck,
      color: 'from-purple-500 to-pink-500',
      bg: 'bg-purple-50',
      change: '+3%',
      positive: true,
      view: 'doctors' as ViewType,
    },
    {
      label: "Today's Appointments",
      value: stats.todayAppointments.toLocaleString(),
      icon: Calendar,
      color: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-50',
      change: stats.todayAppointments > 0 ? 'Live' : 'None',
      positive: true,
      view: 'appointments' as ViewType,
    },
    {
      label: 'Branches',
      value: stats.totalBranches.toLocaleString(),
      icon: Building2,
      color: 'from-green-500 to-emerald-500',
      bg: 'bg-green-50',
      change: 'Active',
      positive: true,
      view: 'branches' as ViewType,
    },
  ] : [];

  const statusCards = stats ? [
    { label: 'Scheduled',  value: stats.scheduledAppointments,  color: 'bg-blue-500',   icon: Clock },
    { label: 'Completed',  value: stats.completedAppointments,  color: 'bg-green-500',  icon: CheckCircle },
    { label: 'Cancelled',  value: stats.cancelledAppointments,  color: 'bg-red-500',    icon: XCircle },
  ] : [];

  return (
    <div className="p-6 lg:p-8 min-h-full">
      {/* Header */}
      <motion.div className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            {new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
          </p>
        </div>
        <button onClick={refetch}
          className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
          <RefreshCw size={16} className={`text-slate-500 ${loading ? 'animate-spin' : ''}`}/>
        </button>
      </motion.div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl mb-6 text-red-700">
          <AlertCircle size={18}/>
          <span className="text-sm flex-1">Could not load dashboard stats: {error}</span>
          <button onClick={refetch} className="text-xs underline flex items-center gap-1"><RefreshCw size={11}/> Retry</button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {loading ? (
          [...Array(4)].map((_,i) => (
            <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-slate-200 rounded-xl"/>
                <div className="w-12 h-4 bg-slate-200 rounded"/>
              </div>
              <div className="h-7 bg-slate-200 rounded mb-2 w-1/2"/>
              <div className="h-4 bg-slate-200 rounded w-2/3"/>
            </div>
          ))
        ) : kpis.map((kpi, i) => (
          <motion.div key={kpi.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4, shadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            onClick={() => setCurrentView?.(kpi.view)}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm cursor-pointer hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${kpi.color} rounded-xl flex items-center justify-center shadow-md`}>
                <kpi.icon size={22} className="text-white"/>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${kpi.positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {kpi.change}
              </span>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">{kpi.value}</p>
            <p className="text-sm text-slate-500">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Appointment Status Row */}
      {!loading && statusCards.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {statusCards.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity:0,x:-10 }} animate={{ opacity:1,x:0 }} transition={{ delay: 0.3+i*0.06 }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
              <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <s.icon size={18} className="text-white"/>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4">Appointments This Week</h3>
          <AppointmentsChart />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4">Revenue Overview</h3>
          <RevenueChart />
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Today's Appointments</h3>
            <button onClick={() => setCurrentView?.('appointments')} className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          <RecentAppointments appointments={stats?.recentAppointments ?? []} loading={loading} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Stock Alerts</h3>
            <button onClick={() => setCurrentView?.('pharmacy')} className="text-sm text-blue-600 hover:text-blue-700 font-medium">View Pharmacy</button>
          </div>
          <StockAlerts />
        </motion.div>
      </div>
    </div>
  );
}
