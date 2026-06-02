import { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Menu, Search, User, X, Settings as SettingsIcon, LogOut, UserCircle, Shield, HelpCircle, Mail, Phone, MessageSquare } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PatientManagement } from './components/PatientManagement';
import { BranchManagement } from './components/BranchManagement';
import { LaboratoryManagement } from './components/LaboratoryManagement';
import { StockManagement } from './components/StockManagement';
import { FinancialReports } from './components/FinancialReports';
import { DoctorSalary } from './components/DoctorSalary';
import { ConsultantFee } from './components/ConsultantFee';
import { CampaignManagement } from './components/CampaignManagement';
import { Settings } from './components/Settings';
import { DoctorManagement } from './components/DoctorManagement';
import { AppointmentsModule } from './components/AppointmentsModule';
import { PatientAdmission } from './components/PatientAdmission';
import { PharmacyManagement } from './components/PharmacyManagement';
import { BillingInvoicing } from './components/BillingInvoicing';
import { BedManagement } from './components/BedManagement';
import { RadiologyImaging } from './components/RadiologyImaging';
import { BloodBank } from './components/BloodBank';
import { OperationTheater } from './components/OperationTheater';
import { AmbulanceServices } from './components/AmbulanceServices';
import { Login } from './components/Login';
import { EnvironmentIndicator } from './components/EnvironmentIndicator';
import { useApi } from './hooks/useApi';
import { dashboardApi } from './api';

export type ViewType =
  | 'dashboard' | 'patients' | 'appointments' | 'branches'
  | 'laboratory' | 'stock' | 'financial' | 'reports' | 'salary'
  | 'consultantfee' | 'campaigns' | 'settings' | 'doctors'
  | 'admission' | 'pharmacy' | 'billing' | 'beds' | 'radiology'
  | 'bloodbank' | 'ot' | 'ambulance';

// ─── Inner app (needs AuthContext) ───────────────────────
function AppInner() {
  const { isAuthenticated, user, logout } = useAuth();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [currentView,       setCurrentView]       = useState<ViewType>('dashboard');
  const [sidebarCollapsed,  setSidebarCollapsed]  = useState(false);
  const [mobileMenuOpen,    setMobileMenuOpen]    = useState(false);
  const [showProfileMenu,   setShowProfileMenu]   = useState(false);
  const [showProfileModal,  setShowProfileModal]  = useState(false);
  const [showPrivacyModal,  setShowPrivacyModal]  = useState(false);
  const [showHelpModal,     setShowHelpModal]     = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogin = () => {
    // AuthContext already updated state; just trigger re-render
  };

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    setShowProfileMenu(false);
    setCurrentView('dashboard');
  };

  if (!isAuthenticated) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <EnvironmentIndicator />
      </>
    );
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':     return <Dashboard setCurrentView={setCurrentView} />;
      case 'patients':      return <PatientManagement />;
      case 'appointments':  return <AppointmentsModule />;
      case 'branches':      return <BranchManagement />;
      case 'laboratory':    return <LaboratoryManagement />;
      case 'stock':         return <StockManagement />;
      case 'financial':
      case 'reports':       return <FinancialReports />;
      case 'salary':        return <DoctorSalary />;
      case 'consultantfee': return <ConsultantFee />;
      case 'campaigns':     return <CampaignManagement />;
      case 'settings':      return <Settings />;
      case 'doctors':       return <DoctorManagement />;
      case 'admission':     return <PatientAdmission />;
      case 'pharmacy':      return <PharmacyManagement />;
      case 'billing':       return <BillingInvoicing />;
      case 'beds':          return <BedManagement />;
      case 'radiology':     return <RadiologyImaging />;
      case 'bloodbank':     return <BloodBank />;
      case 'ot':            return <OperationTheater />;
      case 'ambulance':     return <AmbulanceServices />;
      default:              return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  const displayName = user?.fullName ?? 'User';
  const displayRole = user?.designation ?? (user?.roles?.[0]?.replace('ROLE_', '') ?? 'Staff');

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <motion.header
          className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm z-50 relative"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search patients, appointments, records..."
                className="pl-10 pr-4 py-2 bg-slate-100/80 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all w-64 lg:w-96"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Notifications bell */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <Bell size={20} className="text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </motion.button>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200/50 overflow-hidden z-50"
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4">
                      <h3 className="text-white font-semibold">Notifications</h3>
                    </div>
                    <div className="p-4 text-center text-slate-500 text-sm py-8">
                      No new notifications
                    </div>
                  </motion.div>
                </>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl px-3 md:px-4 py-2 cursor-pointer shadow-lg shadow-blue-500/30"
              >
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <User size={18} className="text-blue-600" />
                </div>
                <div className="hidden md:block">
                  <p className="text-white text-sm font-medium">{displayName}</p>
                  <p className="text-blue-100 text-xs">{displayRole}</p>
                </div>
              </motion.div>

              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200/50 overflow-hidden z-50"
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                          <User size={24} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-white font-medium">{displayName}</p>
                          <p className="text-blue-100 text-xs">{user?.tenantName}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-2">
                      <motion.button whileHover={{ backgroundColor: 'rgb(241 245 249)' }}
                        onClick={() => { setShowProfileMenu(false); setShowProfileModal(true); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 transition-colors">
                        <UserCircle size={20} className="text-blue-600" /><span>View Profile</span>
                      </motion.button>
                      <motion.button whileHover={{ backgroundColor: 'rgb(241 245 249)' }}
                        onClick={() => { setShowProfileMenu(false); setCurrentView('settings'); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 transition-colors">
                        <SettingsIcon size={20} className="text-purple-600" /><span>Settings</span>
                      </motion.button>
                      <div className="h-px bg-slate-200 my-2" />
                      <motion.button whileHover={{ backgroundColor: 'rgb(254 242 242)' }}
                        onClick={() => { setShowProfileMenu(false); setShowLogoutConfirm(true); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 transition-colors">
                        <LogOut size={20} /><span>Logout</span>
                      </motion.button>
                    </div>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </motion.header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="h-full">{renderView()}</div>
        </main>
      </div>

      {/* Logout Confirm */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="flex justify-center pt-8 pb-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut size={32} className="text-red-600" />
              </div>
            </div>
            <div className="px-8 pb-8 text-center">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Confirm Logout</h3>
              <p className="text-slate-600 mb-6">Are you sure you want to logout?</p>
              <div className="flex gap-3">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors"
                  onClick={() => setShowLogoutConfirm(false)}>
                  Cancel
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                  onClick={handleLogout}>
                  Logout
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <EnvironmentIndicator />
    </div>
  );
}

// ─── Root — wraps everything in AuthProvider ─────────────
export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
