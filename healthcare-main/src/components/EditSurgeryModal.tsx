import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  Calendar,
  Clock,
  User,
  CheckCircle,
  Edit,
  X,
  Stethoscope,
  Building2,
  Search,
  Users
} from 'lucide-react';

interface Surgery {
  id: number;
  surgeryId: string;
  patientName: string;
  surgeryType: string;
  surgeon: string;
  anesthetist: string;
  theaterNo: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  cost: number;
}

interface Patient {
  id: number;
  patientId: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  bloodGroup?: string;
  address?: string;
}

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualification: string;
}

interface Theater {
  id: number;
  name: string;
  floor: string;
  capacity: string;
  equipment: string;
  status: 'Available' | 'Occupied' | 'Maintenance';
}

interface EditSurgeryModalProps {
  surgery: Surgery;
  onClose: () => void;
  onUpdate: () => void;
  patientsList: Patient[];
  doctorsList: Doctor[];
  theaters: Theater[];
}

export function EditSurgeryModal({ 
  surgery, 
  onClose, 
  onUpdate,
  patientsList,
  doctorsList,
  theaters
}: EditSurgeryModalProps) {
  const [patientSearchQuery, setPatientSearchQuery] = useState(surgery.patientName);
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(
    patientsList.find(p => p.name === surgery.patientName) || null
  );
  
  const [formData, setFormData] = useState({
    surgeryType: surgery.surgeryType,
    surgeon: surgery.surgeon,
    anesthetist: surgery.anesthetist,
    theaterNo: surgery.theaterNo,
    scheduledDate: surgery.scheduledDate,
    scheduledTime: surgery.scheduledTime,
    duration: surgery.duration,
    status: surgery.status,
    cost: surgery.cost
  });

  const handleUpdate = () => {
    // Update logic here
    onUpdate();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl modal-scrollbar"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-indigo-500 to-purple-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Edit size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Edit Surgery</h2>
                <p className="text-white/80 text-sm">{surgery.surgeryId}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30"
            >
              <X size={24} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Patient Information */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <User size={20} className="text-indigo-600" />
              Patient Information
            </h3>
            <div className="space-y-4">
              <div className="relative">
                <label className="block text-sm text-slate-600 mb-2">Search Patient *</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search by name or patient ID..."
                    value={patientSearchQuery}
                    onChange={(e) => {
                      setPatientSearchQuery(e.target.value);
                      setShowPatientDropdown(true);
                    }}
                    onFocus={() => setShowPatientDropdown(true)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
                
                {/* Dropdown List */}
                <AnimatePresence>
                  {showPatientDropdown && patientSearchQuery && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl max-h-64 overflow-y-auto z-50 modal-scrollbar"
                    >
                      {patientsList
                        .filter(patient =>
                          patient.name.toLowerCase().includes(patientSearchQuery.toLowerCase()) ||
                          patient.patientId.toLowerCase().includes(patientSearchQuery.toLowerCase())
                        )
                        .map((patient, index) => (
                          <motion.div
                            key={patient.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.03 }}
                            onClick={() => {
                              setSelectedPatient(patient);
                              setPatientSearchQuery(patient.name);
                              setShowPatientDropdown(false);
                            }}
                            className="px-4 py-3 cursor-pointer hover:bg-indigo-50 border-b border-slate-100 last:border-b-0 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-slate-900">{patient.name}</p>
                                <p className="text-xs text-slate-500">{patient.patientId} • {patient.age}y • {patient.gender}</p>
                              </div>
                              <div className="text-xs text-slate-500">{patient.phone}</div>
                            </div>
                          </motion.div>
                        ))}
                      {patientsList.filter(patient =>
                        patient.name.toLowerCase().includes(patientSearchQuery.toLowerCase()) ||
                        patient.patientId.toLowerCase().includes(patientSearchQuery.toLowerCase())
                      ).length === 0 && (
                        <div className="px-4 py-6 text-center text-slate-500">
                          <Users size={32} className="mx-auto mb-2 text-slate-300" />
                          <p className="text-sm">No patients found</p>
                          <p className="text-xs text-slate-400 mt-1">Try a different search term</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Selected Patient Info */}
                {selectedPatient && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-4 bg-indigo-50 rounded-xl border border-indigo-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-indigo-900">Selected Patient</p>
                        <p className="text-indigo-600">{selectedPatient.name}</p>
                        <p className="text-xs text-indigo-500 mt-1">
                          {selectedPatient.patientId} • {selectedPatient.age}y • {selectedPatient.gender} • {selectedPatient.phone}
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setSelectedPatient(null);
                          setPatientSearchQuery('');
                        }}
                        className="p-2 bg-white rounded-lg hover:bg-indigo-100 transition-colors"
                      >
                        <X size={16} className="text-indigo-600" />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-2">Surgery Type *</label>
                <select 
                  value={formData.surgeryType}
                  onChange={(e) => setFormData({...formData, surgeryType: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Surgery Type</option>
                  <option value="Appendectomy">Appendectomy</option>
                  <option value="Orthopedic Surgery">Orthopedic Surgery</option>
                  <option value="Cardiac Surgery">Cardiac Surgery</option>
                  <option value="Neurosurgery">Neurosurgery</option>
                  <option value="General Surgery">General Surgery</option>
                  <option value="Laparoscopic Surgery">Laparoscopic Surgery</option>
                  <option value="Cesarean Section">Cesarean Section</option>
                  <option value="Hernia Repair">Hernia Repair</option>
                  <option value="Joint Replacement">Joint Replacement</option>
                </select>
              </div>
            </div>
          </div>

          {/* Medical Team */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Stethoscope size={20} className="text-purple-600" />
              Medical Team
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Surgeon *</label>
                <select 
                  value={formData.surgeon}
                  onChange={(e) => setFormData({...formData, surgeon: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Surgeon</option>
                  {doctorsList
                    .filter(doc => doc.specialty !== 'Anesthesiology')
                    .map(doctor => (
                      <option key={doctor.id} value={doctor.name}>
                        {doctor.name} - {doctor.specialty}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Anesthetist *</label>
                <select 
                  value={formData.anesthetist}
                  onChange={(e) => setFormData({...formData, anesthetist: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Anesthetist</option>
                  {doctorsList
                    .filter(doc => doc.specialty === 'Anesthesiology')
                    .map(doctor => (
                      <option key={doctor.id} value={doctor.name}>
                        {doctor.name} - {doctor.qualification}
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </div>

          {/* Schedule Details */}
          <div>
            <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Calendar size={20} className="text-blue-600" />
              Schedule Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Theater *</label>
                <select 
                  value={formData.theaterNo}
                  onChange={(e) => setFormData({...formData, theaterNo: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Theater</option>
                  {theaters.map(theater => (
                    <option key={theater.id} value={theater.name}>
                      {theater.name} - {theater.floor} ({theater.status})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Expected Duration *</label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  placeholder="e.g., 2 hours"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Scheduled Date *</label>
                <input
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({...formData, scheduledDate: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Scheduled Time *</label>
                <input
                  type="text"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({...formData, scheduledTime: e.target.value})}
                  placeholder="e.g., 09:00 AM"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Status *</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as Surgery['status']})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Estimated Cost (₹) *</label>
                <input
                  type="number"
                  value={formData.cost}
                  onChange={(e) => setFormData({...formData, cost: Number(e.target.value)})}
                  placeholder="Enter amount"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-6 border-t border-slate-200 rounded-b-3xl">
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUpdate}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl shadow-lg"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Update Surgery
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
