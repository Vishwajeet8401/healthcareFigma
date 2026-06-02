import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, User, Building2, Stethoscope, FileText, CheckCircle, Search, ChevronDown, Phone, X } from 'lucide-react';

interface AppointmentBookingProps {
  onBack: () => void;
  patients?: Array<{
    id: number;
    name: string;
    age: number;
    phone: string;
  }>;
}

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM',
  '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM'
];

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualification: string;
  branch: string;
}

const doctors: Doctor[] = [
  { id: 1, name: 'Dr. Sarah Williams', specialty: 'General Surgery', qualification: 'MBBS, MS (General Surgery)', branch: 'Main Branch' },
  { id: 2, name: 'Dr. Michael Brown', specialty: 'Orthopedic Surgery', qualification: 'MBBS, MS (Orthopedics)', branch: 'Northside' },
  { id: 3, name: 'Dr. James Lee', specialty: 'Cardiothoracic Surgery', qualification: 'MBBS, MCh (Cardio)', branch: 'Eastside' },
  { id: 4, name: 'Dr. Robert Chen', specialty: 'Internal Medicine', qualification: 'MBBS, MD (Medicine)', branch: 'Main Branch' },
  { id: 5, name: 'Dr. Lisa Wong', specialty: 'Pediatrics', qualification: 'MBBS, MD (Pediatrics)', branch: 'Westside' },
  { id: 6, name: 'Dr. David Kumar', specialty: 'Neurosurgery', qualification: 'MBBS, MCh (Neuro)', branch: 'Northside' },
  { id: 7, name: 'Dr. Emily Davis', specialty: 'Obstetrics & Gynecology', qualification: 'MBBS, MS (OB-GYN)', branch: 'Main Branch' },
  { id: 8, name: 'Dr. Thomas Anderson', specialty: 'Cardiology', qualification: 'MBBS, DM (Cardiology)', branch: 'Eastside' },
  { id: 9, name: 'Dr. Jennifer Martinez', specialty: 'Dermatology', qualification: 'MBBS, MD (Dermatology)', branch: 'Westside' },
  { id: 10, name: 'Dr. William Taylor', specialty: 'Pulmonology', qualification: 'MBBS, MD (Pulmonology)', branch: 'Main Branch' }
];

export function AppointmentBooking({ onBack, patients }: AppointmentBookingProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [appointmentType, setAppointmentType] = useState('');
  const [notes, setNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [patientSearchQuery, setPatientSearchQuery] = useState('');
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<{id: number; name: string; age: number; phone: string} | null>(null);

  // Doctor search states
  const [doctorSearchQuery, setDoctorSearchQuery] = useState('');
  const [showDoctorDropdown, setShowDoctorDropdown] = useState(false);
  const [selectedDoctorObj, setSelectedDoctorObj] = useState<Doctor | null>(null);

  // Default patients if none provided
  const defaultPatients = [
    { id: 1, name: 'John Anderson', age: 45, phone: '+91 98765 43210' },
    { id: 2, name: 'Emily Chen', age: 32, phone: '+91 98765 43211' },
    { id: 3, name: 'Robert Williams', age: 58, phone: '+91 98765 43212' },
    { id: 4, name: 'Maria Garcia', age: 28, phone: '+91 98765 43213' },
    { id: 5, name: 'David Smith', age: 35, phone: '+91 98765 43214' },
    { id: 6, name: 'Sarah Johnson', age: 42, phone: '+91 98765 43215' },
    { id: 7, name: 'Michael Brown', age: 51, phone: '+91 98765 43216' },
    { id: 8, name: 'Lisa Davis', age: 29, phone: '+91 98765 43217' },
  ];

  const patientsList = patients || defaultPatients;

  const filteredPatients = patientsList.filter(patient =>
    patient.name.toLowerCase().includes(patientSearchQuery.toLowerCase()) ||
    patient.phone.includes(patientSearchQuery)
  );

  const handlePatientSelect = (patient: typeof patientsList[0]) => {
    setSelectedPatient(patient);
    setPatientSearchQuery(patient.name);
    setShowPatientDropdown(false);
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase())
  );

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctorObj(doctor);
    setDoctorSearchQuery(doctor.name);
    setShowDoctorDropdown(false);
  };

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onBack();
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto"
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
          <h2 className="text-3xl text-slate-900">Book New Appointment</h2>
          <p className="text-slate-600">Schedule a new patient appointment</p>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-6 mb-8 shadow-2xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle size={32} />
            </div>
            <div>
              <h3 className="text-2xl mb-1">Appointment Booked Successfully!</h3>
              <p className="text-green-100">Confirmation sent via SMS, Email, and WhatsApp</p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Booking Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              <h3 className="text-xl text-slate-900">Patient Information</h3>
            </div>
            <div className="relative">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
                <input
                  type="text"
                  placeholder="Search patient by name or phone..."
                  value={patientSearchQuery}
                  onChange={(e) => setPatientSearchQuery(e.target.value)}
                  onFocus={() => setShowPatientDropdown(true)}
                  onBlur={() => setTimeout(() => setShowPatientDropdown(false), 200)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                />
              </div>
              {showPatientDropdown && filteredPatients.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 shadow-xl rounded-xl z-20 max-h-80 overflow-y-auto"
                >
                  {filteredPatients.map((patient, index) => (
                    <motion.button
                      key={patient.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                      onClick={() => handlePatientSelect(patient)}
                      className={`w-full px-4 py-3 text-left border-b border-slate-100 last:border-b-0 transition-all ${
                        index === 0 ? 'rounded-t-xl' : ''
                      } ${
                        index === filteredPatients.length - 1 ? 'rounded-b-xl' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-900 mb-1">{patient.name}</p>
                          <div className="flex items-center gap-3 text-sm text-slate-600">
                            <span className="flex items-center gap-1">
                              <User size={14} />
                              Age: {patient.age}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone size={14} />
                              {patient.phone}
                            </span>
                          </div>
                        </div>
                        {selectedPatient?.id === patient.id && (
                          <CheckCircle size={20} className="text-purple-500" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
              {showPatientDropdown && patientSearchQuery && filteredPatients.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 shadow-xl rounded-xl z-20 p-4 text-center"
                >
                  <p className="text-slate-500">No patients found</p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Doctor Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Stethoscope size={20} className="text-white" />
              </div>
              <h3 className="text-xl text-slate-900">Select Doctor</h3>
            </div>
            <div className="relative">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
                <input
                  type="text"
                  placeholder="Search doctor by name or specialty..."
                  value={doctorSearchQuery}
                  onChange={(e) => setDoctorSearchQuery(e.target.value)}
                  onFocus={() => setShowDoctorDropdown(true)}
                  onBlur={() => setTimeout(() => setShowDoctorDropdown(false), 200)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                />
              </div>
              {showDoctorDropdown && filteredDoctors.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 shadow-xl rounded-xl z-20 max-h-80 overflow-y-auto"
                >
                  {filteredDoctors.map((doctor, index) => (
                    <motion.button
                      key={doctor.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                      onClick={() => handleDoctorSelect(doctor)}
                      className={`w-full px-4 py-3 text-left border-b border-slate-100 last:border-b-0 transition-all ${
                        index === 0 ? 'rounded-t-xl' : ''
                      } ${
                        index === filteredDoctors.length - 1 ? 'rounded-b-xl' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-900 mb-1">{doctor.name}</p>
                          <div className="flex items-center gap-3 text-sm text-slate-600">
                            <span className="flex items-center gap-1">
                              <Stethoscope size={14} />
                              Specialty: {doctor.specialty}
                            </span>
                            <span className="flex items-center gap-1">
                              <Building2 size={14} />
                              {doctor.branch}
                            </span>
                          </div>
                        </div>
                        {selectedDoctorObj?.id === doctor.id && (
                          <CheckCircle size={20} className="text-purple-500" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
              {showDoctorDropdown && doctorSearchQuery && filteredDoctors.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 shadow-xl rounded-xl z-20 p-4 text-center"
                >
                  <p className="text-slate-500">No doctors found</p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Date & Time Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Calendar size={20} className="text-white" />
              </div>
              <h3 className="text-xl text-slate-900">Date & Time</h3>
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-700 mb-2">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-700 mb-2">Select Time Slot</label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <motion.button
                    key={time}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedTime(time)}
                    className={`px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedTime === time
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {time}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Appointment Type & Notes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <FileText size={20} className="text-white" />
              </div>
              <h3 className="text-xl text-slate-900">Additional Information</h3>
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-700 mb-2">Appointment Type</label>
              <select
                value={appointmentType}
                onChange={(e) => setAppointmentType(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all"
              >
                <option value="">Select type...</option>
                <option value="consultation">Consultation</option>
                <option value="treatment">Treatment</option>
                <option value="follow-up">Follow-up</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 mb-2">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional notes or symptoms..."
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all resize-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 shadow-2xl text-white sticky top-8"
          >
            <h3 className="text-2xl mb-6">Appointment Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-purple-100 text-sm mb-1">Doctor</p>
                <p className="text-lg">{selectedDoctorObj?.name || 'Not selected'}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-purple-100 text-sm mb-1">Date</p>
                <p className="text-lg">{selectedDate ? new Date(selectedDate).toLocaleDateString() : 'Not selected'}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-purple-100 text-sm mb-1">Time</p>
                <p className="text-lg">{selectedTime || 'Not selected'}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-purple-100 text-sm mb-1">Type</p>
                <p className="text-lg">{appointmentType || 'Not selected'}</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={!selectedDoctorObj || !selectedDate || !selectedTime || !appointmentType}
              className="w-full px-6 py-4 bg-white text-purple-600 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Book Appointment
            </motion.button>

            <p className="text-purple-100 text-xs text-center mt-4">
              Reminders will be sent via SMS, Email & WhatsApp
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}