import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  Shield, 
  Users, 
  Bell,
  Lock,
  Globe,
  DollarSign,
  Mail,
  Smartphone,
  Database,
  Key,
  Eye,
  EyeOff,
  Check,
  X,
  Plus,
  Edit,
  Trash2,
  Save,
  Calendar,
  Clock,
  FileText,
  Building2,
  Stethoscope,
  FlaskConical,
  Pill,
  Scan,
  Droplet,
  Scissors,
  Ambulance,
  Bed,
  UserPlus,
  Package,
  Megaphone,
  Server,
  Activity
} from 'lucide-react';
import { envManager } from '../config/environment';

const rolePermissions = [
  {
    role: 'Administrator',
    color: 'from-red-500 to-pink-500',
    permissions: {
      dashboard: { view: true, edit: true, delete: true },
      patients: { view: true, edit: true, delete: true },
      appointments: { view: true, edit: true, delete: true },
      billing: { view: true, edit: true, delete: true },
      inventory: { view: true, edit: true, delete: true },
      reports: { view: true, edit: true, delete: true },
      settings: { view: true, edit: true, delete: true },
      users: { view: true, edit: true, delete: true },
    }
  },
  {
    role: 'Doctor',
    color: 'from-blue-500 to-cyan-500',
    permissions: {
      dashboard: { view: true, edit: false, delete: false },
      patients: { view: true, edit: true, delete: false },
      appointments: { view: true, edit: true, delete: false },
      billing: { view: true, edit: false, delete: false },
      inventory: { view: true, edit: false, delete: false },
      reports: { view: true, edit: false, delete: false },
      settings: { view: false, edit: false, delete: false },
      users: { view: false, edit: false, delete: false },
    }
  },
  {
    role: 'Receptionist',
    color: 'from-green-500 to-emerald-500',
    permissions: {
      dashboard: { view: true, edit: false, delete: false },
      patients: { view: true, edit: true, delete: false },
      appointments: { view: true, edit: true, delete: false },
      billing: { view: true, edit: true, delete: false },
      inventory: { view: true, edit: false, delete: false },
      reports: { view: false, edit: false, delete: false },
      settings: { view: false, edit: false, delete: false },
      users: { view: false, edit: false, delete: false },
    }
  },
  {
    role: 'Pharmacist',
    color: 'from-purple-500 to-indigo-500',
    permissions: {
      dashboard: { view: true, edit: false, delete: false },
      patients: { view: true, edit: false, delete: false },
      appointments: { view: false, edit: false, delete: false },
      billing: { view: true, edit: true, delete: false },
      inventory: { view: true, edit: true, delete: true },
      reports: { view: true, edit: false, delete: false },
      settings: { view: false, edit: false, delete: false },
      users: { view: false, edit: false, delete: false },
    }
  },
  {
    role: 'Accountant',
    color: 'from-orange-500 to-amber-500',
    permissions: {
      dashboard: { view: true, edit: false, delete: false },
      patients: { view: true, edit: false, delete: false },
      appointments: { view: false, edit: false, delete: false },
      billing: { view: true, edit: true, delete: false },
      inventory: { view: true, edit: false, delete: false },
      reports: { view: true, edit: true, delete: false },
      settings: { view: false, edit: false, delete: false },
      users: { view: false, edit: false, delete: false },
    }
  },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'notifications' | 'billing' | 'integrations' | 'roles' | 'modules' | 'environment'>('general');

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'environment', label: 'Environment', icon: Server },
    { id: 'modules', label: 'Module Settings', icon: Package },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: DollarSign },
    { id: 'integrations', label: 'Integrations', icon: Database },
    { id: 'roles', label: 'Role Permissions', icon: Users },
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-slate-50 via-violet-50 to-slate-100 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30"
          >
            <SettingsIcon size={32} className="text-white" />
          </motion.div>
          <div>
            <h1 className="text-3xl text-slate-900">System Settings</h1>
            <p className="text-slate-600">Configure application preferences and permissions</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-2 shadow-lg border border-slate-200/50 mb-6 overflow-x-auto"
      >
        <div className="flex gap-2 min-w-max">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Tab Content */}
      {activeTab === 'general' && <GeneralSettings />}
      {activeTab === 'environment' && <EnvironmentSettings />}
      {activeTab === 'modules' && <ModuleSettings />}
      {activeTab === 'security' && <SecuritySettings />}
      {activeTab === 'notifications' && <NotificationSettings />}
      {activeTab === 'billing' && <BillingSettings />}
      {activeTab === 'integrations' && <IntegrationSettings />}
      {activeTab === 'roles' && <RolePermissionsSettings permissions={rolePermissions} />}
    </div>
  );
}

function GeneralSettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Building2 size={24} className="text-violet-600" />
          Organization Details
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-600 mb-2">Organization Name</label>
            <input
              type="text"
              defaultValue="MediCare Pro"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Contact Email</label>
            <input
              type="email"
              defaultValue="contact@medicarepro.com"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Phone Number</label>
            <input
              type="tel"
              defaultValue="+91 98765 43210"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Address</label>
            <textarea
              rows={3}
              defaultValue="123 Medical Plaza, Downtown District"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Globe size={24} className="text-violet-600" />
          Regional Settings
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-600 mb-2">Timezone</label>
            <select className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all">
              <option>Asia/Kolkata (IST)</option>
              <option>America/New_York (EST)</option>
              <option>Europe/London (GMT)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Currency</label>
            <select className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all">
              <option>INR (₹)</option>
              <option>USD ($)</option>
              <option>EUR (€)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Date Format</label>
            <select className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Language</label>
            <select className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all">
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
            </select>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 lg:col-span-2"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Clock size={24} className="text-violet-600" />
          Business Hours
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
            <div key={day} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
              <input type="checkbox" defaultChecked={day !== 'Sunday'} className="w-5 h-5 rounded border-slate-300" />
              <span className="flex-1 text-slate-700">{day}</span>
              <input type="time" defaultValue="09:00" className="px-3 py-1 bg-white rounded-lg border border-slate-200 text-sm" />
              <span className="text-slate-400">-</span>
              <input type="time" defaultValue="18:00" className="px-3 py-1 bg-white rounded-lg border border-slate-200 text-sm" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="lg:col-span-2 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Save size={20} />
        <span>Save Changes</span>
      </motion.button>
    </div>
  );
}

function EnvironmentSettings() {
  const currentEnv = envManager.getCurrentEnvironment();
  const config = envManager.getConfig();
  const isProduction = envManager.isProduction();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Server size={24} className="text-violet-600" />
          Current Environment
        </h3>
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-600">Active Environment</span>
              <span className={`px-3 py-1 rounded-full text-xs ${
                isProduction ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {currentEnv.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">API URL:</span>
                <span className="text-slate-900 break-all text-right ml-2">{config.apiUrl}</span>
              </div>
              {config.wsUrl && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">WebSocket:</span>
                  <span className="text-slate-900 break-all text-right ml-2">{config.wsUrl}</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl">
            <p className="text-sm text-slate-600 mb-2">Environment Detection</p>
            <p className="text-xs text-slate-500">
              The system automatically detects the environment based on the hostname:
            </p>
            <ul className="text-xs text-slate-500 mt-2 space-y-1 ml-4 list-disc">
              <li><strong>localhost</strong> or <strong>127.0.0.1</strong> → Development</li>
              <li><strong>tools.infinitiosoftware.com</strong> → Production</li>
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Activity size={24} className="text-violet-600" />
          Feature Flags
        </h3>
        <div className="space-y-3">
          {Object.entries(config.features).map(([feature, enabled]) => (
            <div key={feature} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-700 capitalize">
                {feature.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              {enabled ? (
                <Check size={18} className="text-green-600" />
              ) : (
                <X size={18} className="text-red-400" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Database size={24} className="text-violet-600" />
          API Configuration
        </h3>
        <div className="space-y-3">
          <div className="p-3 bg-slate-50 rounded-xl">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-slate-600">Request Timeout</span>
              <span className="text-sm text-slate-900">{config.api.timeout / 1000}s</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div 
                className="bg-violet-500 h-2 rounded-full" 
                style={{ width: `${(config.api.timeout / 60000) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-slate-600">Retry Attempts</span>
              <span className="text-sm text-slate-900">{config.api.retryAttempts}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div 
                className="bg-indigo-500 h-2 rounded-full" 
                style={{ width: `${(config.api.retryAttempts / 5) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-slate-600">Retry Delay</span>
              <span className="text-sm text-slate-900">{config.api.retryDelay / 1000}s</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full" 
                style={{ width: `${(config.api.retryDelay / 5000) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Server size={24} className="text-violet-600" />
          Server Endpoints
        </h3>
        <div className="space-y-3">
          <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-sm text-green-900">Development Server</p>
            </div>
            <p className="text-xs text-green-700 break-all">
              http://localhost:8080
            </p>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <p className="text-sm text-blue-900">Production Server</p>
            </div>
            <p className="text-xs text-blue-700 break-all">
              https://tools.infinitiosoftware.com/appointment
            </p>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <div className="flex items-start gap-2">
              <Activity size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">
                The environment automatically switches based on the current hostname. 
                Manual override is available via the environment indicator.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ModuleSettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Package size={24} className="text-violet-600" />
          Module Activation
        </h3>
        <div className="space-y-4">
          {[
            { name: 'Patient Management', status: 'active', color: 'green' },
            { name: 'Appointment Scheduling', status: 'active', color: 'green' },
            { name: 'Billing and Invoicing', status: 'active', color: 'green' },
            { name: 'Inventory Management', status: 'active', color: 'green' },
            { name: 'Laboratory Integration', status: 'pending', color: 'orange' },
            { name: 'Insurance Portal', status: 'disconnected', color: 'red' },
            { name: 'Analytics Dashboard', status: 'active', color: 'green' },
          ].map((module, index) => (
            <div key={module.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-700">{module.name}</span>
              <span className={`px-3 py-1 rounded-full text-xs ${
                module.status === 'active' ? 'bg-green-100 text-green-700' :
                module.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                'bg-red-100 text-red-700'
              }`}>
                {module.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Megaphone size={24} className="text-violet-600" />
          Module Notifications
        </h3>
        <div className="space-y-3">
          {['Patient Registration', 'Appointment Confirmation', 'Payment Received', 'Stock Alert', 'Lab Results Ready'].map((item) => (
            <div key={item} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-700">{item}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="lg:col-span-2 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Save size={20} />
        <span>Save Module Settings</span>
      </motion.button>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Lock size={24} className="text-violet-600" />
          Password Policy
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Minimum Length</span>
            <input type="number" defaultValue="8" className="w-20 px-3 py-1 bg-white rounded-lg border border-slate-200 text-center" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Require Uppercase</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Require Numbers</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Require Special Characters</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Password Expiry (days)</span>
            <input type="number" defaultValue="90" className="w-20 px-3 py-1 bg-white rounded-lg border border-slate-200 text-center" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Key size={24} className="text-violet-600" />
          Two-Factor Authentication
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Enable 2FA</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">SMS Authentication</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Email Authentication</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Authenticator App</span>
            <input type="checkbox" className="w-5 h-5 rounded border-slate-300" />
          </div>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="lg:col-span-2 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Save size={20} />
        <span>Save Security Settings</span>
      </motion.button>
    </div>
  );
}

function NotificationSettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Mail size={24} className="text-violet-600" />
          Email Notifications
        </h3>
        <div className="space-y-3">
          {['New Appointment', 'Appointment Reminder', 'Payment Received', 'Stock Alert', 'New Patient Registration'].map((item) => (
            <div key={item} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-700">{item}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <Smartphone size={24} className="text-violet-600" />
          SMS Notifications
        </h3>
        <div className="space-y-3">
          {['Appointment Confirmation', 'Appointment Reminder', 'Payment Reminder', 'Lab Results Ready', 'Prescription Ready'].map((item) => (
            <div key={item} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-700">{item}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="lg:col-span-2 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Save size={20} />
        <span>Save Notification Settings</span>
      </motion.button>
    </div>
  );
}

function BillingSettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <DollarSign size={24} className="text-violet-600" />
          Payment Methods
        </h3>
        <div className="space-y-3">
          {['Cash', 'Credit/Debit Card', 'UPI', 'Net Banking', 'Insurance'].map((method) => (
            <div key={method} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-700">{method}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
          <FileText size={24} className="text-violet-600" />
          Invoice Settings
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-600 mb-2">Invoice Prefix</label>
            <input
              type="text"
              defaultValue="INV-"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-2">Tax Rate (%)</label>
            <input
              type="number"
              defaultValue="18"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Auto-send Invoice</span>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
          </div>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="lg:col-span-2 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Save size={20} />
        <span>Save Billing Settings</span>
      </motion.button>
    </div>
  );
}

function IntegrationSettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[
        { name: 'SMS Gateway', status: 'connected', color: 'green' },
        { name: 'Email Service', status: 'connected', color: 'green' },
        { name: 'Payment Gateway', status: 'connected', color: 'green' },
        { name: 'Laboratory API', status: 'pending', color: 'orange' },
        { name: 'Insurance Portal', status: 'disconnected', color: 'red' },
        { name: 'Analytics Platform', status: 'connected', color: 'green' },
      ].map((integration, index) => (
        <motion.div
          key={integration.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl text-slate-900">{integration.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs ${
              integration.status === 'connected' ? 'bg-green-100 text-green-700' :
              integration.status === 'pending' ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
              {integration.status}
            </span>
          </div>
          <p className="text-slate-600 text-sm mb-4">
            Configure {integration.name.toLowerCase()} integration settings and API credentials.
          </p>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 px-4 py-2 bg-violet-100 text-violet-700 rounded-xl hover:bg-violet-200 transition-colors"
            >
              Configure
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 px-4 py-2 rounded-xl transition-colors ${
                integration.status === 'connected'
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function RolePermissionsSettings({ permissions }: { permissions: typeof rolePermissions }) {
  return (
    <div className="space-y-6">
      {permissions.map((role, index) => (
        <motion.div
          key={role.role}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 bg-gradient-to-br ${role.color} rounded-xl flex items-center justify-center shadow-md`}>
                <Shield size={24} className="text-white" />
              </div>
              <h3 className="text-xl text-slate-900">{role.role}</h3>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-violet-100 text-violet-700 rounded-xl hover:bg-violet-200 transition-colors"
            >
              <Edit size={16} />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(role.permissions).map(([module, perms]) => (
              <div key={module} className="p-4 bg-slate-50 rounded-xl">
                <h4 className="text-sm text-slate-900 mb-3 capitalize">{module}</h4>
                <div className="space-y-2">
                  {Object.entries(perms).map(([action, allowed]) => (
                    <div key={action} className="flex items-center gap-2">
                      {allowed ? (
                        <Check size={16} className="text-green-600" />
                      ) : (
                        <X size={16} className="text-red-400" />
                      )}
                      <span className={`text-xs capitalize ${allowed ? 'text-slate-700' : 'text-slate-400'}`}>
                        {action}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Plus size={20} />
        <span>Add New Role</span>
      </motion.button>
    </div>
  );
}