import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  FileText,
  DollarSign,
  Pill,
  Download,
  Printer,
  Send,
  Activity,
  Image as ImageIcon,
  Clipboard
} from 'lucide-react';

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  lastVisit: string;
  nextAppointment: string | null;
  status: string;
  pendingBills: number;
  treatments: number;
}

interface PatientDetailsProps {
  patient: Patient;
  onBack: () => void;
}

const medicalHistory = [
  { date: '2024-12-01', diagnosis: 'Dental Cavity', treatment: 'Filling', doctor: 'Dr. Sarah Johnson', cost: 3500 },
  { date: '2024-11-15', diagnosis: 'Teeth Cleaning', treatment: 'Prophylaxis', doctor: 'Dr. Michael Brown', cost: 2000 },
  { date: '2024-10-20', diagnosis: 'Root Canal', treatment: 'Endodontic Therapy', doctor: 'Dr. Sarah Johnson', cost: 8500 },
];

const prescriptions = [
  { date: '2024-12-01', medication: 'Amoxicillin 500mg', dosage: '3 times daily', duration: '7 days' },
  { date: '2024-12-01', medication: 'Ibuprofen 400mg', dosage: 'As needed', duration: '5 days' },
];

export function PatientDetails({ patient, onBack }: PatientDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'prescription' | 'billing'>('overview');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-all"
        >
          <ArrowLeft size={20} className="text-slate-700" />
        </motion.button>
        <div>
          <h2 className="text-3xl text-slate-900">Patient Details</h2>
          <p className="text-slate-600">Complete medical and billing information</p>
        </div>
      </div>

      {/* Patient Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 mb-8 shadow-2xl text-white overflow-hidden relative"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-white rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-2xl mb-1">{patient.name}</h3>
              <p className="text-purple-100">{patient.age} years • {patient.gender}</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Phone size={18} />
              <p className="text-purple-100 text-sm">Phone</p>
            </div>
            <p className="text-lg">{patient.phone}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Mail size={18} />
              <p className="text-purple-100 text-sm">Email</p>
            </div>
            <p className="text-lg truncate">{patient.email}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={18} />
              <p className="text-purple-100 text-sm">Address</p>
            </div>
            <p className="text-lg">{patient.address}</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: 'overview' as const, label: 'Overview', icon: Activity },
          { id: 'history' as const, label: 'Medical History', icon: FileText },
          { id: 'prescription' as const, label: 'Prescriptions', icon: Pill },
          { id: 'billing' as const, label: 'Billing', icon: DollarSign },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50 shadow'
            }`}
          >
            <tab.icon size={18} />
            <span>{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Calendar size={24} className="text-white" />
              </div>
              <div>
                <p className="text-slate-600 text-sm">Total Visits</p>
                <p className="text-2xl text-slate-900">{patient.treatments}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Activity size={24} className="text-white" />
              </div>
              <div>
                <p className="text-slate-600 text-sm">Last Visit</p>
                <p className="text-2xl text-slate-900">{new Date(patient.lastVisit).toLocaleDateString()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <DollarSign size={24} className="text-white" />
              </div>
              <div>
                <p className="text-slate-600 text-sm">Pending Bills</p>
                <p className="text-2xl text-slate-900">₹{patient.pendingBills.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {activeTab === 'history' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl text-slate-900">Treatment History</h3>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Download size={16} />
                <span className="text-sm">Download</span>
              </motion.button>
            </div>
          </div>

          <div className="space-y-4">
            {medicalHistory.map((record, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-4 border border-slate-200/50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <FileText size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-slate-900">{record.diagnosis}</h4>
                        <p className="text-sm text-slate-600">{new Date(record.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="ml-13 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-slate-600">Treatment</p>
                        <p className="text-sm text-slate-900">{record.treatment}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Doctor</p>
                        <p className="text-sm text-slate-900">{record.doctor}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg text-slate-900">₹{record.cost.toLocaleString()}</p>
                    <p className="text-xs text-slate-600">Cost</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'prescription' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl text-slate-900">Digital Prescriptions</h3>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Printer size={16} />
                <span className="text-sm">Print</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Send size={16} />
                <span className="text-sm">Send</span>
              </motion.button>
            </div>
          </div>

          <div className="space-y-4">
            {prescriptions.map((prescription, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200/50"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Pill size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-slate-900 mb-1">{prescription.medication}</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-slate-600">Dosage</p>
                        <p className="text-slate-900">{prescription.dosage}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Duration</p>
                        <p className="text-slate-900">{prescription.duration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Prescribed</p>
                        <p className="text-slate-900">{new Date(prescription.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'billing' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl text-slate-900">Billing Information</h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg shadow-lg"
            >
              <Send size={16} />
              <span className="text-sm">Send Payment Reminder</span>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200/50">
              <p className="text-slate-600 text-sm mb-1">Total Billed</p>
              <p className="text-2xl text-slate-900">₹{(medicalHistory.reduce((acc, r) => acc + r.cost, 0)).toLocaleString()}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200/50">
              <p className="text-slate-600 text-sm mb-1">Paid</p>
              <p className="text-2xl text-slate-900">₹{(medicalHistory.reduce((acc, r) => acc + r.cost, 0) - patient.pendingBills).toLocaleString()}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200/50">
              <p className="text-slate-600 text-sm mb-1">Pending</p>
              <p className="text-2xl text-slate-900">₹{patient.pendingBills.toLocaleString()}</p>
            </div>
          </div>

          <p className="text-slate-600 text-sm bg-blue-50 rounded-xl p-4 border border-blue-200/50">
            💡 Payment reminders are automatically sent via WhatsApp, SMS, and Email with a direct payment link
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
