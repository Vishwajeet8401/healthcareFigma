import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  FlaskConical, 
  Package, 
  DollarSign,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Stethoscope,
  Calculator,
  Megaphone,
  UserCheck,
  Bed,
  Pill,
  Receipt,
  Scan,
  Droplet,
  Ambulance
} from 'lucide-react';
import { ViewType } from '../App';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const menuItems = [
  { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard, color: 'from-blue-500 to-cyan-500' },
  { id: 'patients' as ViewType, label: 'Patient Management', icon: Users, color: 'from-purple-500 to-pink-500' },
  { id: 'admission' as ViewType, label: 'Patient Admission', icon: Bed, color: 'from-purple-500 to-pink-500' },
  { id: 'appointments' as ViewType, label: 'Appointments', icon: Activity, color: 'from-teal-500 to-cyan-500' },
  { id: 'doctors' as ViewType, label: 'Doctor Management', icon: Stethoscope, color: 'from-blue-500 to-indigo-500' },
  { id: 'branches' as ViewType, label: 'Multi-Branch Access', icon: Building2, color: 'from-green-500 to-emerald-500' },
  { id: 'salary' as ViewType, label: 'Doctor Salary', icon: UserCheck, color: 'from-cyan-500 to-blue-500' },
  { id: 'consultantfee' as ViewType, label: 'Consultant Fees', icon: Calculator, color: 'from-indigo-500 to-purple-500' },
  { id: 'laboratory' as ViewType, label: 'Laboratory', icon: FlaskConical, color: 'from-orange-500 to-red-500' },
  { id: 'radiology' as ViewType, label: 'Radiology & Imaging', icon: Scan, color: 'from-cyan-500 to-blue-500' },
  { id: 'pharmacy' as ViewType, label: 'Pharmacy', icon: Pill, color: 'from-green-500 to-emerald-500' },
  { id: 'stock' as ViewType, label: 'Stock Management', icon: Package, color: 'from-violet-500 to-purple-500' },
  { id: 'billing' as ViewType, label: 'Billing & Invoicing', icon: Receipt, color: 'from-blue-500 to-cyan-500' },
  { id: 'beds' as ViewType, label: 'Bed Management', icon: Bed, color: 'from-purple-500 to-pink-500' },
  { id: 'bloodbank' as ViewType, label: 'Blood Bank', icon: Droplet, color: 'from-red-500 to-pink-500' },
  { id: 'ot' as ViewType, label: 'Operation Theater', icon: Activity, color: 'from-indigo-500 to-purple-500' },
  { id: 'ambulance' as ViewType, label: 'Ambulance Services', icon: Ambulance, color: 'from-amber-500 to-orange-500' },
  { id: 'campaigns' as ViewType, label: 'Campaigns', icon: Megaphone, color: 'from-orange-500 to-amber-500' },
  { id: 'financial' as ViewType, label: 'Financial Reports', icon: DollarSign, color: 'from-yellow-500 to-orange-500' },
];

export function Sidebar({ currentView, setCurrentView, collapsed, setCollapsed, mobileMenuOpen, setMobileMenuOpen }: SidebarProps) {
  const handleNavClick = (view: ViewType) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ 
          width: collapsed ? 80 : 280,
          x: 0
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl relative z-50"
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-white/10">
          <motion.div 
            className="flex items-center gap-3"
            animate={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
          >
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Stethoscope size={24} />
            </motion.div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <h1 className="text-xl bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    MediCare Pro
                  </h1>
                  <p className="text-xs text-slate-400">Enterprise Solution</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, x: collapsed ? 0 : 4 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-gradient-to-r ' + item.color + ' shadow-lg'
                    : 'hover:bg-white/5'
                }`}
              >
                <div className={`${isActive ? 'text-white' : 'text-slate-400'} flex-shrink-0`}>
                  <Icon size={20} />
                </div>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className={`text-sm overflow-hidden whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <motion.button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-28 w-6 h-6 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </motion.button>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <motion.button
            onClick={() => handleNavClick('settings')}
            whileHover={{ scale: 1.02 }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              currentView === 'settings' 
                ? 'bg-gradient-to-r from-violet-500 to-purple-500 shadow-lg'
                : 'hover:bg-white/5'
            } ${collapsed ? 'justify-center' : ''}`}
          >
            <Settings size={20} className={`${currentView === 'settings' ? 'text-white' : 'text-slate-400'} flex-shrink-0`} />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className={`text-sm overflow-hidden whitespace-nowrap ${
                    currentView === 'settings' ? 'text-white' : 'text-slate-300'
                  }`}
                >
                  Settings
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl z-50"
            >
              {/* Logo Section */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                    <Stethoscope size={24} />
                  </div>
                  <div>
                    <h1 className="text-xl bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                      MediCare Pro
                    </h1>
                    <p className="text-xs text-slate-400">Enterprise Solution</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? 'bg-gradient-to-r ' + item.color + ' shadow-lg'
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400'} />
                      <span className={`text-sm ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-white/10">
                <button 
                  onClick={() => handleNavClick('settings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    currentView === 'settings'
                      ? 'bg-gradient-to-r from-violet-500 to-purple-500 shadow-lg'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <Settings size={20} className={currentView === 'settings' ? 'text-white' : 'text-slate-400'} />
                  <span className={`text-sm ${currentView === 'settings' ? 'text-white' : 'text-slate-300'}`}>Settings</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}