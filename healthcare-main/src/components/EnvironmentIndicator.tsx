import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Server, Activity, AlertCircle, CheckCircle, X, Settings } from 'lucide-react';
import { envManager } from '../config/environment';
import { api } from '../services/api';

export function EnvironmentIndicator() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [showSettings, setShowSettings] = useState(false);

  const currentEnv = envManager.getCurrentEnvironment();
  const config = envManager.getConfig();
  const isProduction = envManager.isProduction();

  useEffect(() => {
    checkServerHealth();
    const interval = setInterval(checkServerHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [currentEnv]);

  const checkServerHealth = async () => {
    setServerStatus('checking');
    const isHealthy = await api.healthCheck();
    setServerStatus(isHealthy ? 'online' : 'offline');
  };

  const switchEnvironment = () => {
    const newEnv = currentEnv === 'development' ? 'production' : 'development';
    envManager.setEnvironment(newEnv);
  };

  return (
    <>
      {/* Main Indicator Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-4 left-4 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-lg backdrop-blur-sm border-2 transition-all ${
            isProduction
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-400 text-white'
              : 'bg-gradient-to-r from-orange-500 to-amber-500 border-orange-400 text-white'
          }`}
        >
          <Server size={16} />
          <span className="text-xs uppercase tracking-wider">{currentEnv}</span>
          <div className="flex items-center gap-1">
            <motion.div
              animate={{
                scale: serverStatus === 'online' ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 2,
                repeat: serverStatus === 'online' ? Infinity : 0,
              }}
              className={`w-2 h-2 rounded-full ${
                serverStatus === 'online' ? 'bg-white' :
                serverStatus === 'offline' ? 'bg-red-300' :
                'bg-yellow-300 animate-pulse'
              }`}
            />
          </div>
        </motion.button>

        {/* Expanded Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-full left-0 mb-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            >
              {/* Header */}
              <div className={`p-4 ${
                isProduction
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : 'bg-gradient-to-r from-orange-500 to-amber-500'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Server size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-white">Environment</h3>
                      <p className="text-white/80 text-xs">{config.name.toUpperCase()}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <X size={16} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Server Status */}
                <div className="p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Server Status</span>
                    {serverStatus === 'online' ? (
                      <div className="flex items-center gap-1 text-green-600">
                        <CheckCircle size={16} />
                        <span className="text-xs">Online</span>
                      </div>
                    ) : serverStatus === 'offline' ? (
                      <div className="flex items-center gap-1 text-red-600">
                        <AlertCircle size={16} />
                        <span className="text-xs">Offline</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-amber-600">
                        <Activity size={16} className="animate-pulse" />
                        <span className="text-xs">Checking...</span>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 break-all">{config.apiUrl}</div>
                </div>

                {/* Features */}
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600 mb-2 block">Active Features</span>
                  <div className="space-y-1">
                    {Object.entries(config.features).map(([feature, enabled]) => (
                      <div key={feature} className="flex items-center justify-between text-xs">
                        <span className="text-slate-700 capitalize">
                          {feature.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        {enabled ? (
                          <CheckCircle size={14} className="text-green-600" />
                        ) : (
                          <X size={14} className="text-slate-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* API Configuration */}
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600 mb-2 block">API Configuration</span>
                  <div className="space-y-1 text-xs text-slate-700">
                    <div className="flex justify-between">
                      <span>Timeout:</span>
                      <span>{config.api.timeout / 1000}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Retry Attempts:</span>
                      <span>{config.api.retryAttempts}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Retry Delay:</span>
                      <span>{config.api.retryDelay / 1000}s</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={checkServerHealth}
                    disabled={serverStatus === 'checking'}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-violet-100 text-violet-700 rounded-xl hover:bg-violet-200 transition-colors disabled:opacity-50"
                  >
                    <Activity size={14} className={serverStatus === 'checking' ? 'animate-spin' : ''} />
                    <span className="text-xs">Check Status</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSettings(true)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-xl hover:bg-indigo-200 transition-colors"
                  >
                    <Settings size={14} />
                    <span className="text-xs">Configure</span>
                  </motion.button>
                </div>

                {/* Environment Switch (only in development) */}
                {!isProduction && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={switchEnvironment}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <Server size={14} />
                    <span className="text-xs">Switch to Production</span>
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-violet-500 to-purple-500 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Settings size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl text-white">Environment Settings</h3>
                      <p className="text-white/80 text-sm">Configure server connection</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <X size={20} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-amber-900 mb-1">Environment Auto-Detection</p>
                      <p className="text-xs text-amber-700">
                        The system automatically detects the environment based on the hostname. 
                        Manual switching is only available in development mode.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-700">Current Environment</span>
                      <span className={`px-2 py-1 rounded-lg text-xs ${
                        isProduction ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {currentEnv.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">{config.apiUrl}</div>
                  </div>

                  {!isProduction && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        switchEnvironment();
                        setShowSettings(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                      <Server size={18} />
                      <span>Switch to Production</span>
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
