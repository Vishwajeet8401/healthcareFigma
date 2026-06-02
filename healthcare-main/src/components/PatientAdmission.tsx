import { useState, useEffect } from 'react';
import { patientApi, bedApi } from '../api';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserPlus,
  Users,
  Bed,
  Activity,
  FileText,
  Download,
  Eye,
  Plus,
  Search,
  Filter,
  Calendar,
  Clock,
  Heart,
  Pill,
  Stethoscope,
  ClipboardList,
  Thermometer,
  Droplet,
  TrendingUp,
  User,
  Phone,
  Mail,
  MapPin,
  Shield,
  CreditCard,
  Building2,
  X,
  CheckCircle,
  AlertCircle,
  Edit,
  Printer,
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { DischargeSummary } from './DischargeSummary';
import { RecordVitalsModal } from './RecordVitalsModal';
import { AddMedicationModal } from './AddMedicationModal';
import { AddTreatmentModal } from './AddTreatmentModal';
import { AddLabReportModal } from './AddLabReportModal';
import { AddNursingNoteModal } from './AddNursingNoteModal';

type AdmissionStatus = 'admitted' | 'discharged';
type ViewMode = 'list' | 'admitNew' | 'viewDetails';

interface AdmittedPatient {
  id: number;
  patientId: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  admissionDate: string;
  admissionTime: string;
  roomNumber: string;
  bedNumber: string;
  ward: string;
  diagnosis: string;
  doctorInCharge: string;
  status: AdmissionStatus;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
    validity: string;
  };
  vitals: {
    date: string;
    time: string;
    temperature: string;
    bloodPressure: string;
    heartRate: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  }[];
  medications: {
    id: number;
    name: string;
    dosage: string;
    frequency: string;
    startDate: string;
    endDate: string;
    status: string;
  }[];
  treatments: {
    id: number;
    date: string;
    time: string;
    procedure: string;
    doctor: string;
    notes: string;
  }[];
  labReports: {
    id: number;
    date: string;
    testName: string;
    result: string;
    normalRange: string;
    status: string;
    attachmentName?: string;
    attachmentFile?: File;
  }[];
  nursingNotes: {
    id: number;
    date: string;
    time: string;
    note: string;
    nurse: string;
  }[];
  dischargeSummary?: {
    dischargeDate: string;
    dischargeTime: string;
    finalDiagnosis: string;
    treatmentGiven: string;
    medicationsOnDischarge: string;
    followUpInstructions: string;
    dietaryAdvice: string;
    nextVisitDate: string;
    dischargedBy: string;
    totalBill: number;
  };
}

const mockAdmittedPatients: AdmittedPatient[] = [
  {
    id: 1,
    patientId: 'PAT001',
    name: 'John Anderson',
    age: 45,
    gender: 'Male',
    phone: '+91 98765 43210',
    email: 'john.anderson@email.com',
    address: '123 Main St, Downtown',
    admissionDate: '2025-12-20',
    admissionTime: '14:30',
    roomNumber: '301',
    bedNumber: 'B1',
    ward: 'General Ward',
    diagnosis: 'Acute Appendicitis',
    doctorInCharge: 'Dr. Sarah Johnson',
    status: 'admitted',
    emergencyContact: {
      name: 'Jane Anderson',
      relation: 'Wife',
      phone: '+91 98765 43211'
    },
    insurance: {
      provider: 'Star Health Insurance',
      policyNumber: 'SHI123456789',
      validity: '2026-12-31'
    },
    vitals: [
      {
        date: '2025-12-27',
        time: '08:00',
        temperature: '98.6°F',
        bloodPressure: '120/80',
        heartRate: '72 bpm',
        respiratoryRate: '16/min',
        oxygenSaturation: '98%'
      },
      {
        date: '2025-12-26',
        time: '20:00',
        temperature: '99.1°F',
        bloodPressure: '118/78',
        heartRate: '75 bpm',
        respiratoryRate: '18/min',
        oxygenSaturation: '97%'
      },
      {
        date: '2025-12-26',
        time: '08:00',
        temperature: '99.5°F',
        bloodPressure: '122/82',
        heartRate: '78 bpm',
        respiratoryRate: '17/min',
        oxygenSaturation: '96%'
      }
    ],
    medications: [
      {
        id: 1,
        name: 'Paracetamol',
        dosage: '500mg',
        frequency: '3 times daily',
        startDate: '2025-12-20',
        endDate: '2025-12-27',
        status: 'active'
      },
      {
        id: 2,
        name: 'Amoxicillin',
        dosage: '250mg',
        frequency: '2 times daily',
        startDate: '2025-12-20',
        endDate: '2025-12-27',
        status: 'active'
      },
      {
        id: 3,
        name: 'Omeprazole',
        dosage: '20mg',
        frequency: 'Once daily before breakfast',
        startDate: '2025-12-20',
        endDate: '2025-12-30',
        status: 'active'
      }
    ],
    treatments: [
      {
        id: 1,
        date: '2025-12-21',
        time: '10:00',
        procedure: 'Appendectomy',
        doctor: 'Dr. Sarah Johnson',
        notes: 'Laparoscopic appendectomy performed successfully. Patient stable post-surgery.'
      },
      {
        id: 2,
        date: '2025-12-22',
        time: '09:00',
        procedure: 'Wound Dressing',
        doctor: 'Dr. Sarah Johnson',
        notes: 'Post-operative wound inspection. Healing well, no complications observed.'
      }
    ],
    labReports: [
      {
        id: 1,
        date: '2025-12-20',
        testName: 'Complete Blood Count',
        result: 'WBC: 12,000/μL',
        normalRange: '4,000-11,000/μL',
        status: 'completed'
      },
      {
        id: 2,
        date: '2025-12-20',
        testName: 'Blood Sugar',
        result: '95 mg/dL',
        normalRange: '70-100 mg/dL',
        status: 'completed'
      },
      {
        id: 3,
        date: '2025-12-22',
        testName: 'Hemoglobin',
        result: '14.5 g/dL',
        normalRange: '13.5-17.5 g/dL',
        status: 'completed'
      }
    ],
    nursingNotes: [
      {
        id: 1,
        date: '2025-12-27',
        time: '08:00',
        note: 'Patient is stable. Wound dressing changed. No signs of infection.',
        nurse: 'Nurse Mary'
      },
      {
        id: 2,
        date: '2025-12-26',
        time: '20:00',
        note: 'Patient complained of mild pain. Pain medication administered.',
        nurse: 'Nurse John'
      },
      {
        id: 3,
        date: '2025-12-26',
        time: '08:00',
        note: 'Patient had good sleep. Vitals stable. Started on light diet.',
        nurse: 'Nurse Mary'
      }
    ]
  },
  {
    id: 2,
    patientId: 'PAT002',
    name: 'Emily Chen',
    age: 32,
    gender: 'Female',
    phone: '+91 98765 43220',
    email: 'emily.chen@email.com',
    address: '456 Oak Avenue, Westside',
    admissionDate: '2025-12-25',
    admissionTime: '10:15',
    roomNumber: '205',
    bedNumber: 'A3',
    ward: 'ICU',
    diagnosis: 'Severe Pneumonia',
    doctorInCharge: 'Dr. Michael Brown',
    status: 'admitted',
    emergencyContact: {
      name: 'David Chen',
      relation: 'Husband',
      phone: '+91 98765 43221'
    },
    insurance: {
      provider: 'HDFC ERGO Health Insurance',
      policyNumber: 'HDFC987654321',
      validity: '2026-06-30'
    },
    vitals: [
      {
        date: '2025-12-27',
        time: '08:00',
        temperature: '100.2°F',
        bloodPressure: '110/70',
        heartRate: '88 bpm',
        respiratoryRate: '22/min',
        oxygenSaturation: '94%'
      },
      {
        date: '2025-12-26',
        time: '20:00',
        temperature: '101.5°F',
        bloodPressure: '108/68',
        heartRate: '92 bpm',
        respiratoryRate: '24/min',
        oxygenSaturation: '92%'
      }
    ],
    medications: [
      {
        id: 1,
        name: 'Azithromycin',
        dosage: '500mg',
        frequency: 'Once daily',
        startDate: '2025-12-25',
        endDate: '2025-12-30',
        status: 'active'
      },
      {
        id: 2,
        name: 'Salbutamol',
        dosage: '2 puffs',
        frequency: 'Every 6 hours',
        startDate: '2025-12-25',
        endDate: '2025-12-30',
        status: 'active'
      }
    ],
    treatments: [
      {
        id: 1,
        date: '2025-12-25',
        time: '11:00',
        procedure: 'Oxygen Therapy',
        doctor: 'Dr. Michael Brown',
        notes: 'Patient on continuous oxygen support. Monitoring oxygen saturation levels closely.'
      }
    ],
    labReports: [
      {
        id: 1,
        date: '2025-12-25',
        testName: 'Chest X-Ray',
        result: 'Bilateral infiltrates',
        normalRange: 'Clear lung fields',
        status: 'completed'
      }
    ],
    nursingNotes: [
      {
        id: 1,
        date: '2025-12-27',
        time: '08:00',
        note: 'Patient showing improvement. Breathing easier. Oxygen saturation improved to 94%.',
        nurse: 'Nurse Sarah'
      }
    ]
  }
];

// Doctor interface and list for searchable dropdown
interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualification: string;
}

const doctorsList: Doctor[] = [
  { id: 1, name: 'Dr. Sarah Williams', specialty: 'General Surgery', qualification: 'MBBS, MS (General Surgery)' },
  { id: 2, name: 'Dr. Michael Brown', specialty: 'Orthopedic Surgery', qualification: 'MBBS, MS (Orthopedics)' },
  { id: 3, name: 'Dr. James Lee', specialty: 'Cardiothoracic Surgery', qualification: 'MBBS, MCh (Cardio)' },
  { id: 4, name: 'Dr. Robert Chen', specialty: 'Internal Medicine', qualification: 'MBBS, MD (Medicine)' },
  { id: 5, name: 'Dr. Lisa Wong', specialty: 'Pediatrics', qualification: 'MBBS, MD (Pediatrics)' },
  { id: 6, name: 'Dr. David Kumar', specialty: 'Neurosurgery', qualification: 'MBBS, MCh (Neuro)' },
  { id: 7, name: 'Dr. Emily Davis', specialty: 'Obstetrics & Gynecology', qualification: 'MBBS, MS (OB-GYN)' },
  { id: 8, name: 'Dr. Thomas Anderson', specialty: 'Cardiology', qualification: 'MBBS, DM (Cardiology)' },
  { id: 9, name: 'Dr. Jennifer Martinez', specialty: 'Dermatology', qualification: 'MBBS, MD (Dermatology)' },
  { id: 10, name: 'Dr. William Taylor', specialty: 'Pulmonology', qualification: 'MBBS, MD (Pulmonology)' }
];

export function PatientAdmission() {
  const [admissionsList, setAdmissionsList] = useState<AdmittedPatient[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedPatient, setSelectedPatient] = useState<AdmittedPatient | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | AdmissionStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'medications' | 'treatments' | 'labs' | 'notes'>('overview');
  const [showDischargeSummary, setShowDischargeSummary] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<AdmittedPatient | null>(null);
  const [deletingPatient, setDeletingPatient] = useState<AdmittedPatient | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Form state for editing
  const [formData, setFormData] = useState({
    roomNumber: '',
    bedNumber: '',
    ward: '',
    diagnosis: '',
    doctorInCharge: ''
  });

  // Mock discharge summary data
  const mockDischargeSummary = {
    dischargeDate: '2025-12-27',
    dischargeTime: '16:00',
    finalDiagnosis: 'Acute Appendicitis - Successfully Treated',
    treatmentGiven: `1. Emergency Laparoscopic Appendectomy performed on 2025-12-21
2. Post-operative care and monitoring in General Ward
3. Intravenous antibiotics for 5 days (Amoxicillin 250mg)
4. Pain management with Paracetamol 500mg
5. Wound care and dressing changes twice daily
6. Gradual diet progression from liquids to solids`,
    medicationsOnDischarge: `1. Paracetamol 500mg - Take 1 tablet 3 times daily for 5 days (for pain relief)
2. Amoxicillin 250mg - Take 1 capsule 2 times daily for 7 days (antibiotic)
3. Multivitamin - Take 1 tablet daily for 1 month
4. Apply prescribed ointment on surgical wound twice daily`,
    followUpInstructions: `1. Keep the surgical wound clean and dry
2. Change dressing every alternate day or as advised
3. Watch for signs of infection (redness, swelling, discharge, fever)
4. Avoid heavy lifting and strenuous activities for 2 weeks
5. Return to normal activities gradually
6. Follow-up appointment scheduled for stitch removal
7. Contact hospital immediately if experiencing severe pain, fever, or bleeding`,
    dietaryAdvice: `1. Start with light, easily digestible foods
2. Avoid spicy, oily, and fried foods for 2 weeks
3. Include high-fiber foods to prevent constipation
4. Drink plenty of water (8-10 glasses per day)
5. Avoid alcohol and carbonated drinks
6. Small frequent meals recommended
7. Gradually return to normal diet as tolerated`,
    nextVisitDate: '2026-01-03',
    dischargedBy: 'Dr. Sarah Johnson',
    totalBill: 125000
  };

  const filteredPatients = admissionsList.filter(patient => {
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          patient.patientId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPatients = filteredPatients.slice(startIndex, endIndex);

  const handleViewDetails = (patient: AdmittedPatient) => {
    setSelectedPatient(patient);
    setViewMode('viewDetails');
  };

  const handleDischarge = (patient: AdmittedPatient) => {
    setSelectedPatient(patient);
    setShowDischargeSummary(true);
  };

  const handleEditAdmission = () => {
    if (!editingPatient || !formData.roomNumber || !formData.bedNumber) {
      alert('Please fill in all required fields');
      return;
    }

    const updatedAdmissions = admissionsList.map(admission =>
      admission.id === editingPatient.id
        ? {
            ...admission,
            roomNumber: formData.roomNumber,
            bedNumber: formData.bedNumber,
            ward: formData.ward,
            diagnosis: formData.diagnosis,
            doctorInCharge: formData.doctorInCharge
          }
        : admission
    );

    setAdmissionsList(updatedAdmissions);
    setShowEditModal(false);
    setEditingPatient(null);
    resetForm();
  };

  const handleDeleteAdmission = () => {
    if (deletingPatient) {
      setAdmissionsList(admissionsList.filter(admission => admission.id !== deletingPatient.id));
      setShowDeleteModal(false);
      setDeletingPatient(null);
    }
  };

  const openEditModal = (patient: AdmittedPatient) => {
    setEditingPatient(patient);
    setFormData({
      roomNumber: patient.roomNumber,
      bedNumber: patient.bedNumber,
      ward: patient.ward,
      diagnosis: patient.diagnosis,
      doctorInCharge: patient.doctorInCharge
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (patient: AdmittedPatient) => {
    setDeletingPatient(patient);
    setShowDeleteModal(true);
  };

  const resetForm = () => {
    setFormData({
      roomNumber: '',
      bedNumber: '',
      ward: '',
      diagnosis: '',
      doctorInCharge: ''
    });
  };

  const handlePageSizeChange = (newSize: number) => {
    setItemsPerPage(newSize);
    setCurrentPage(1);
  };

  // Load current admissions from backend (beds with Occupied status)
  const fetchAdmissions = async () => {
    try {
      const res = await bedApi.getAll({ status: 'Occupied', size: 200 });
      if (res && res.data && res.data.content) {
        const beds = res.data.content;
        const mapped = beds.map((b: any) => ({
          id: b.id,
          patientId: b.patientId ? String(b.patientId) : `BED-${b.id}`,
          name: b.patientName || 'Unknown',
          age: b.age || 0,
          gender: b.gender || 'Unknown',
          phone: b.patientPhone || '',
          email: b.patientEmail || '',
          address: b.notes || '',
          admissionDate: b.admissionDate || '',
          admissionTime: '',
          roomNumber: (b.bedNumber || '').split('-')[0] || '',
          bedNumber: (b.bedNumber || '').split('-')[1] || (b.bedNumber || ''),
          ward: b.ward || '',
          diagnosis: '',
          doctorInCharge: '',
          status: 'admitted',
          emergencyContact: { name: '', relation: '', phone: '' },
          insurance: { provider: '', policyNumber: '', validity: '' },
          vitals: [],
          medications: [],
          treatments: [],
          labReports: [],
          nursingNotes: []
        }));
        setAdmissionsList(mapped);
      }
    } catch (err) {
      console.error('Failed to fetch admissions', err);
    }
  };

  useEffect(() => { fetchAdmissions(); }, []);



  const exportDischargeSummary = () => {
    if (selectedPatient) {
      setShowDischargeSummary(true);
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100 p-4 md:p-8">
      {viewMode === 'list' && (
        <>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30"
                >
                  <Bed size={32} className="text-white" />
                </motion.div>
                <div>
                  <h1 className="text-3xl text-slate-900">Patient Admission</h1>
                  <p className="text-slate-600">Manage in-patient admissions and care</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('admitNew')}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <UserPlus size={20} />
                <span>Admit New Patient</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Total Admitted', value: admissionsList.filter(p => p.status === 'admitted').length.toString(), icon: Users, color: 'from-purple-500 to-pink-500' },
              { label: 'Critical Care', value: admissionsList.filter(p => p.status === 'admitted' && p.ward === 'ICU').length.toString(), icon: Activity, color: 'from-red-500 to-orange-500' },
              { label: 'Total Admissions', value: admissionsList.length.toString(), icon: Bed, color: 'from-green-500 to-emerald-500' },
              { label: 'Discharged', value: admissionsList.filter(p => p.status === 'discharged').length.toString(), icon: CheckCircle, color: 'from-blue-500 to-cyan-500' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <p className="text-slate-600 text-sm mb-1">{stat.label}</p>
                <h3 className="text-3xl text-slate-900">{stat.value}</h3>
              </motion.div>
            ))}
          </div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by patient name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'admitted', 'discharged'] as const).map((status) => (
                  <motion.button
                    key={status}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-3 rounded-xl transition-all ${
                      filterStatus === status
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Patients List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-50 to-pink-50">
                  <tr>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Patient ID</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Patient Name</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Room/Bed</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Ward</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Admission Date</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Doctor</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Status</th>
                    <th className="text-left py-4 px-6 text-sm text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPatients.map((patient, index) => (
                    <motion.tr
                      key={patient.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-900 font-medium">{patient.patientId}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm text-slate-900">{patient.name}</p>
                            <p className="text-xs text-slate-500">{patient.age}Y, {patient.gender}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-900">{patient.roomNumber}/{patient.bedNumber}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-700">{patient.ward}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-slate-900">{patient.admissionDate}</div>
                        <div className="text-xs text-slate-500">{patient.admissionTime}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-900">{patient.doctorInCharge}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-lg text-xs ${
                          patient.status === 'admitted'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleViewDetails(patient)}
                            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye size={18} className="text-purple-600" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => openEditModal(patient)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit Admission"
                          >
                            <Edit size={18} className="text-blue-600" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => openDeleteModal(patient)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Admission"
                          >
                            <Trash2 size={18} className="text-red-600" />
                          </motion.button>
                          {patient.status === 'admitted' && (
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleDischarge(patient)}
                              className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                              title="Discharge Patient"
                            >
                              <CheckCircle size={18} className="text-green-600" />
                            </motion.button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 border-t border-slate-200"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <p className="text-slate-600 text-sm">
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredPatients.length)} of {filteredPatients.length} admissions
                  </p>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-slate-600">Show:</label>
                    <select
                      value={itemsPerPage}
                      onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={15}>15</option>
                      <option value={20}>20</option>
                    </select>
                    <span className="text-sm text-slate-600">per page</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      currentPage === 1
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md hover:shadow-lg'
                    }`}
                  >
                    <ChevronLeft size={18} />
                    <span>Previous</span>
                  </motion.button>
                  
                  <div className="flex items-center gap-1 mx-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <motion.button
                        key={page}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 rounded-xl transition-all ${
                          currentPage === page
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {page}
                      </motion.button>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      currentPage === totalPages
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md hover:shadow-lg'
                    }`}
                  >
                    <span>Next</span>
                    <ChevronRight size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}

      {viewMode === 'admitNew' && (
        <AdmitNewPatientForm onClose={() => setViewMode('list')} onSaved={() => { fetchAdmissions(); }} />
      )}

      {viewMode === 'viewDetails' && selectedPatient && (
        <PatientDetailsView
          patient={selectedPatient}
          onClose={() => {
            setViewMode('list');
            setSelectedPatient(null);
          }}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onExportDischarge={exportDischargeSummary}
        />
      )}

      {/* Discharge Summary Modal */}
      {selectedPatient && (
        <DischargeSummary
          isOpen={showDischargeSummary}
          onClose={() => setShowDischargeSummary(false)}
          patient={{
            patientId: selectedPatient.patientId,
            name: selectedPatient.name,
            age: selectedPatient.age,
            gender: selectedPatient.gender,
            admissionDate: selectedPatient.admissionDate,
            roomNumber: selectedPatient.roomNumber,
            bedNumber: selectedPatient.bedNumber,
            ward: selectedPatient.ward,
            doctorInCharge: selectedPatient.doctorInCharge,
          }}
          summary={mockDischargeSummary}
        />
      )}

      {/* Edit Admission Modal */}
      <AnimatePresence>
        {showEditModal && editingPatient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-500 to-cyan-500 p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                      <Edit size={28} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl text-white">Edit Admission</h2>
                      <p className="text-white/80 text-sm">{editingPatient.name} - {editingPatient.patientId}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowEditModal(false)}
                    className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30"
                  >
                    <X size={24} className="text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Form */}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Room Number *</label>
                    <input
                      type="text"
                      value={formData.roomNumber}
                      onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Bed Number *</label>
                    <input
                      type="text"
                      value={formData.bedNumber}
                      onChange={(e) => setFormData({ ...formData, bedNumber: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Ward *</label>
                    <select
                      value={formData.ward}
                      onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Ward</option>
                      <option value="General Ward">General Ward</option>
                      <option value="ICU">ICU</option>
                      <option value="Private Room">Private Room</option>
                      <option value="Emergency Ward">Emergency Ward</option>
                      <option value="Pediatric Ward">Pediatric Ward</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Doctor In Charge *</label>
                    <input
                      type="text"
                      value={formData.doctorInCharge}
                      onChange={(e) => setFormData({ ...formData, doctorInCharge: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Diagnosis *</label>
                  <textarea
                    value={formData.diagnosis}
                    onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-slate-50 p-6 border-t border-slate-200 rounded-b-3xl">
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleEditAdmission}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle size={20} />
                      Save Changes
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Admission Modal */}
      <AnimatePresence>
        {showDeleteModal && deletingPatient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-red-500 to-rose-500 p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                      <Trash2 size={28} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl text-white">Delete Admission</h2>
                      <p className="text-white/80 text-sm">Confirm deletion</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowDeleteModal(false)}
                    className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30"
                  >
                    <X size={24} className="text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-xl border border-red-100">
                  <AlertCircle size={24} className="text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-slate-900 mb-2">Are you sure you want to delete this admission?</h3>
                    <p className="text-sm text-slate-600 mb-2">
                      <strong>Patient:</strong> {deletingPatient.name} ({deletingPatient.patientId})
                    </p>
                    <p className="text-sm text-slate-600 mb-2">
                      <strong>Room/Bed:</strong> {deletingPatient.roomNumber}/{deletingPatient.bedNumber}
                    </p>
                    <p className="text-sm text-red-600">
                      This action cannot be undone. All admission data will be permanently deleted.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-slate-50 p-6 border-t border-slate-200 rounded-b-3xl">
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDeleteAdmission}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl shadow-lg"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Trash2 size={20} />
                      Delete Admission
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Admit New Patient Form Component
function AdmitNewPatientForm({ onClose, onSaved }: { onClose: () => void; onSaved?: () => void }) {
  const [patientSearchQuery, setPatientSearchQuery] = useState('');
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<{
    id: number;
    patientId: string;
    name: string;
    age: number;
    gender: string;
    phone: string;
    email: string;
    address: string;
  } | null>(null);

  // Doctor search states
  const [doctorSearchQuery, setDoctorSearchQuery] = useState('');
  const [showDoctorDropdown, setShowDoctorDropdown] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Medication form states
  const [medications, setMedications] = useState<Array<{
    name: string;
    dosage: string;
    route: string;
    frequency: string;
  }>>([]);
  const [medicationName, setMedicationName] = useState('');
  const [medicationDosage, setMedicationDosage] = useState('');
  const [medicationRoute, setMedicationRoute] = useState('');
  const [medicationFrequency, setMedicationFrequency] = useState('');
  
  // Custom routes and frequencies
  const [routes, setRoutes] = useState<string[]>([
    'Oral',
    'Intravenous (IV)',
    'Intramuscular (IM)',
    'Subcutaneous (SC)',
    'Topical',
    'Inhalation',
    'Sublingual',
    'Rectal'
  ]);
  const [frequencies, setFrequencies] = useState<string[]>([
    'Once Daily (OD)',
    'Twice Daily (BD)',
    'Three Times Daily (TDS)',
    'Four Times Daily (QID)',
    'Every 4 hours',
    'Every 6 hours',
    'Every 8 hours',
    'Every 12 hours',
    'Once Weekly',
    'As Needed (PRN)',
    'Before Meals (AC)',
    'After Meals (PC)',
    'At Bedtime (HS)'
  ]);
  const [showAddRouteModal, setShowAddRouteModal] = useState(false);
  const [showAddFrequencyModal, setShowAddFrequencyModal] = useState(false);
  const [newRoute, setNewRoute] = useState('');
  const [newFrequency, setNewFrequency] = useState('');

  // Ward management states
  const [wards, setWards] = useState<string[]>([
    'General Ward',
    'ICU',
    'Private Room',
    'Semi-Private',
    'Emergency Ward',
    'Pediatric Ward',
    'Maternity Ward'
  ]);
  const [selectedWard, setSelectedWard] = useState('');
  const [showAddWardModal, setShowAddWardModal] = useState(false);
  const [newWard, setNewWard] = useState('');

  // Form submission states
  const [roomNumber, setRoomNumber] = useState('');
  const [bedNumber, setBedNumber] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAdmit = async () => {
    if (!selectedPatient || !selectedWard || !roomNumber || !bedNumber || !diagnosis) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      await bedApi.create({
        bedNumber: `${roomNumber}-${bedNumber}`,
        ward: selectedWard,
        type: "General Bed",
        status: "Occupied",
        patientId: selectedPatient.id,
        patientName: selectedPatient.name,
        admissionDate: new Date().toISOString().split('T')[0],
        notes: JSON.stringify({
          diagnosis,
          doctorInCharge: selectedDoctor?.fullName || '',
          medications
        })
      });
      alert("Patient admitted successfully!");
      if (onSaved) onSaved();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to admit patient.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const [availablePatients, setAvailablePatients] = useState<any[]>([]);

  useEffect(() => {
    if (patientSearchQuery.length > 0) {
      patientApi.search(patientSearchQuery).then(res => {
        if (res.data && res.data.content) {
          setAvailablePatients(res.data.content.map(p => ({
            id: p.id,
            patientId: p.patientCode || `PAT-${p.id}`,
            name: p.fullName || `${p.firstName} ${p.lastName}`,
            age: p.age || 0,
            gender: p.gender || 'Unknown',
            phone: p.phone || '',
            email: p.email || '',
            address: p.address || ''
          })));
        }
      }).catch(err => console.error("Patient search failed", err));
    }
  }, [patientSearchQuery]);



  const filteredPatients = availablePatients.filter(patient =>
    patient.name.toLowerCase().includes(patientSearchQuery.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(patientSearchQuery.toLowerCase()) ||
    patient.phone.includes(patientSearchQuery)
  );

  const handlePatientSelect = (patient: typeof availablePatients[0]) => {
    setSelectedPatient(patient);
    setPatientSearchQuery(`${patient.name} (${patient.patientId})`);
    setShowPatientDropdown(false);
  };

  const filteredDoctors = doctorsList.filter(doctor =>
    doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase())
  );

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setDoctorSearchQuery(doctor.name);
    setShowDoctorDropdown(false);
  };

  const handleAddMedication = () => {
    if (medicationName && medicationDosage && medicationRoute && medicationFrequency) {
      setMedications([...medications, {
        name: medicationName,
        dosage: medicationDosage,
        route: medicationRoute,
        frequency: medicationFrequency
      }]);
      // Reset form
      setMedicationName('');
      setMedicationDosage('');
      setMedicationRoute('');
      setMedicationFrequency('');
    }
  };

  const handleRemoveMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleAddCustomRoute = () => {
    if (newRoute && !routes.includes(newRoute)) {
      setRoutes([...routes, newRoute]);
      setMedicationRoute(newRoute);
      setNewRoute('');
      setShowAddRouteModal(false);
    }
  };

  const handleAddCustomFrequency = () => {
    if (newFrequency && !frequencies.includes(newFrequency)) {
      setFrequencies([...frequencies, newFrequency]);
      setMedicationFrequency(newFrequency);
      setNewFrequency('');
      setShowAddFrequencyModal(false);
    }
  };

  const handleAddWard = () => {
    if (newWard && !wards.includes(newWard)) {
      setWards([...wards, newWard]);
      setSelectedWard(newWard);
      setNewWard('');
      setShowAddWardModal(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto"
    >
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <UserPlus size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Admit New Patient</h2>
                <p className="text-purple-100 text-sm">Select patient from list and fill admission details</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all"
            >
              <X size={20} />
            </motion.button>
          </div>
        </div>

        {/* Form */}
        <div className="p-8 max-h-[calc(100vh-200px)] overflow-y-auto">
          <div className="space-y-8">
            {/* Patient Selection */}
            <div>
              <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
                <User size={20} className="text-purple-600" />
                Select Patient
              </h3>
              <div className="relative">
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
                  <input
                    type="text"
                    placeholder="Search patient by name, ID, or phone..."
                    value={patientSearchQuery}
                    onChange={(e) => setPatientSearchQuery(e.target.value)}
                    onFocus={() => setShowPatientDropdown(true)}
                    onBlur={() => setTimeout(() => setShowPatientDropdown(false), 200)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg"
                  />
                </div>
                {showPatientDropdown && filteredPatients.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute left-0 right-0 top-full mt-2 bg-white border-2 border-slate-200 shadow-2xl rounded-xl z-20 max-h-96 overflow-y-auto"
                  >
                    {filteredPatients.map((patient, index) => (
                      <motion.button
                        key={patient.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        whileHover={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                        onClick={() => handlePatientSelect(patient)}
                        className={`w-full px-6 py-4 text-left border-b border-slate-100 last:border-b-0 transition-all ${
                          index === 0 ? 'rounded-t-xl' : ''
                        } ${
                          index === filteredPatients.length - 1 ? 'rounded-b-xl' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <p className="text-slate-900">{patient.name}</p>
                              <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-lg">
                                {patient.patientId}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                              <span className="flex items-center gap-1">
                                <User size={14} />
                                {patient.age}y, {patient.gender}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone size={14} />
                                {patient.phone}
                              </span>
                            </div>
                          </div>
                          {selectedPatient?.id === patient.id && (
                            <CheckCircle size={24} className="text-purple-500" />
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
                    className="absolute left-0 right-0 top-full mt-2 bg-white border-2 border-slate-200 shadow-xl rounded-xl z-20 p-6 text-center"
                  >
                    <AlertCircle size={32} className="text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-500">No patients found</p>
                    <p className="text-xs text-slate-400 mt-1">Try searching by name, patient ID, or phone number</p>
                  </motion.div>
                )}
              </div>

              {/* Display Selected Patient Info */}
              {selectedPatient && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200"
                >
                  <h4 className="text-sm text-purple-700 mb-3">Selected Patient Details</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-slate-600">Patient ID</p>
                      <p className="text-slate-900">{selectedPatient.patientId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Name</p>
                      <p className="text-slate-900">{selectedPatient.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Age & Gender</p>
                      <p className="text-slate-900">{selectedPatient.age}y, {selectedPatient.gender}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Phone</p>
                      <p className="text-slate-900">{selectedPatient.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Email</p>
                      <p className="text-slate-900">{selectedPatient.email}</p>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-xs text-slate-600">Address</p>
                      <p className="text-slate-900">{selectedPatient.address}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Admission Details */}
            <div>
              <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
                <Bed size={20} className="text-green-600" />
                Admission Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2 flex items-center justify-between">
                    <span>Ward *</span>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAddWardModal(true)}
                      className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs shadow-md hover:shadow-lg transition-all"
                    >
                      <Plus size={14} />
                      <span>Add Ward</span>
                    </motion.button>
                  </label>
                  <select 
                    value={selectedWard}
                    onChange={(e) => setSelectedWard(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select Ward</option>
                    {wards.map((ward, index) => (
                      <option key={index} value={ward}>{ward}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Room Number *</label>
                  <input
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="Room number"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Bed Number *</label>
                  <input
                    type="text"
                    value={bedNumber}
                    onChange={(e) => setBedNumber(e.target.value)}
                    placeholder="Bed number"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Admission Date *</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Admission Time *</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Doctor In-Charge *</label>
                  <div className="relative">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search doctor by name or specialty..."
                        value={doctorSearchQuery}
                        onChange={(e) => {
                          setDoctorSearchQuery(e.target.value);
                          setShowDoctorDropdown(true);
                        }}
                        onFocus={() => setShowDoctorDropdown(true)}
                        className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      />
                      {selectedDoctor && doctorSearchQuery && (
                        <button
                          onClick={() => {
                            setSelectedDoctor(null);
                            setDoctorSearchQuery('');
                            setShowDoctorDropdown(false);
                          }}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>

                    {/* Doctor Dropdown */}
                    <AnimatePresence>
                      {showDoctorDropdown && filteredDoctors.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto modal-scrollbar"
                        >
                          {filteredDoctors.map((doctor) => (
                            <motion.button
                              key={doctor.id}
                              whileHover={{ backgroundColor: '#f8fafc' }}
                              onClick={() => handleDoctorSelect(doctor)}
                              className="w-full px-4 py-3 text-left border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="text-slate-900">{doctor.name}</div>
                                  <div className="text-sm text-slate-500">{doctor.specialty}</div>
                                  <div className="text-xs text-slate-400 mt-1">{doctor.qualification}</div>
                                </div>
                                <Stethoscope size={16} className="text-purple-500" />
                              </div>
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div>
              <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
                <Stethoscope size={20} className="text-teal-600" />
                Medical Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Provisional Diagnosis *</label>
                  <textarea
                    rows={3}
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    placeholder="Enter diagnosis..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Medical History</label>
                  <textarea
                    rows={3}
                    placeholder="Previous medical conditions, allergies, surgeries..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Reason for Admission *</label>
                  <textarea
                    rows={2}
                    placeholder="Brief reason for admission..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Medication Form */}
            <div>
              <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2">
                <Pill size={20} className="text-orange-600" />
                Initial Medications
              </h3>
              
              {/* Medication Input Form */}
              <div className="bg-gradient-to-br from-orange-50 to-pink-50 border-2 border-orange-200 rounded-2xl p-6 mb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Medication Name</label>
                    <input
                      type="text"
                      placeholder="e.g., Paracetamol, Amoxicillin"
                      value={medicationName}
                      onChange={(e) => setMedicationName(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Dosage</label>
                    <input
                      type="text"
                      placeholder="e.g., 500mg, 10ml"
                      value={medicationDosage}
                      onChange={(e) => setMedicationDosage(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Route of Administration</label>
                    <div className="flex gap-2">
                      <select
                        value={medicationRoute}
                        onChange={(e) => setMedicationRoute(e.target.value)}
                        className="flex-1 px-4 py-3 bg-white border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      >
                        <option value="">Select route...</option>
                        {routes.map((route, index) => (
                          <option key={index} value={route}>{route}</option>
                        ))}
                      </select>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowAddRouteModal(true)}
                        className="px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                        title="Add custom route"
                      >
                        <Plus size={20} />
                        <span className="hidden sm:inline">Add</span>
                      </motion.button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Frequency</label>
                    <div className="flex gap-2">
                      <select
                        value={medicationFrequency}
                        onChange={(e) => setMedicationFrequency(e.target.value)}
                        className="flex-1 px-4 py-3 bg-white border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      >
                        <option value="">Select frequency...</option>
                        {frequencies.map((freq, index) => (
                          <option key={index} value={freq}>{freq}</option>
                        ))}
                      </select>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowAddFrequencyModal(true)}
                        className="px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                        title="Add custom frequency"
                      >
                        <Plus size={20} />
                        <span className="hidden sm:inline">Add</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddMedication}
                  disabled={!medicationName || !medicationDosage || !medicationRoute || !medicationFrequency}
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Plus size={20} />
                  Add Medication to List
                </motion.button>
              </div>

              {/* Added Medications List */}
              {medications.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm text-slate-600">Added Medications ({medications.length})</h4>
                  {medications.map((med, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white border-2 border-slate-200 rounded-xl p-4 flex items-center justify-between"
                    >
                      <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-slate-500">Medication</p>
                          <p className="text-slate-900">{med.name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Dosage</p>
                          <p className="text-slate-900">{med.dosage}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Route</p>
                          <p className="text-slate-900">{med.route}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Frequency</p>
                          <p className="text-slate-900">{med.frequency}</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleRemoveMedication(index)}
                        className="ml-4 w-10 h-10 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all flex items-center justify-center"
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-6 border-t border-slate-200">
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
            >
              Cancel
            </motion.button>
            <motion.button
              onClick={handleAdmit}
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                {isSubmitting ? "Admitting..." : "Admit Patient"}
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Add Custom Route Modal */}
      <AnimatePresence>
        {showAddRouteModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Plus size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl text-white">Add Custom Route</h3>
                      <p className="text-orange-100 text-sm">Add a new route of administration</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setShowAddRouteModal(false);
                      setNewRoute('');
                    }}
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all"
                  >
                    <X size={18} />
                  </motion.button>
                </div>
              </div>
              <div className="p-6">
                <label className="block text-sm text-slate-600 mb-2">Route Name</label>
                <input
                  type="text"
                  placeholder="e.g., Transdermal, Ophthalmic"
                  value={newRoute}
                  onChange={(e) => setNewRoute(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomRoute()}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  autoFocus
                />
                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowAddRouteModal(false);
                      setNewRoute('');
                    }}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddCustomRoute}
                    disabled={!newRoute}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Route
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Custom Frequency Modal */}
      <AnimatePresence>
        {showAddFrequencyModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Plus size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl text-white">Add Custom Frequency</h3>
                      <p className="text-purple-100 text-sm">Add a new medication frequency</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setShowAddFrequencyModal(false);
                      setNewFrequency('');
                    }}
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all"
                  >
                    <X size={18} />
                  </motion.button>
                </div>
              </div>
              <div className="p-6">
                <label className="block text-sm text-slate-600 mb-2">Frequency</label>
                <input
                  type="text"
                  placeholder="e.g., Every 2 hours, Alternate days"
                  value={newFrequency}
                  onChange={(e) => setNewFrequency(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomFrequency()}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  autoFocus
                />
                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowAddFrequencyModal(false);
                      setNewFrequency('');
                    }}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddCustomFrequency}
                    disabled={!newFrequency}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Frequency
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Ward Modal */}
      <AnimatePresence>
        {showAddWardModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Plus size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl text-white">Add New Ward</h3>
                      <p className="text-purple-100 text-sm">Add a new ward to the hospital</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setShowAddWardModal(false);
                      setNewWard('');
                    }}
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all"
                  >
                    <X size={18} />
                  </motion.button>
                </div>
              </div>
              <div className="p-6">
                <label className="block text-sm text-slate-600 mb-2">Ward Name</label>
                <input
                  type="text"
                  placeholder="e.g., Cardiology Ward, Oncology Ward"
                  value={newWard}
                  onChange={(e) => setNewWard(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddWard()}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  autoFocus
                />
                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowAddWardModal(false);
                      setNewWard('');
                    }}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddWard}
                    disabled={!newWard}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Ward
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Patient Details View Component
function PatientDetailsView({ 
  patient, 
  onClose, 
  activeTab, 
  setActiveTab,
  onExportDischarge 
}: { 
  patient: AdmittedPatient; 
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  onExportDischarge: () => void;
}) {
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [showMedicationModal, setShowMedicationModal] = useState(false);
  const [showTreatmentModal, setShowTreatmentModal] = useState(false);
  const [showLabReportModal, setShowLabReportModal] = useState(false);
  const [showNursingNoteModal, setShowNursingNoteModal] = useState(false);
  
  const [patientVitals, setPatientVitals] = useState(patient.vitals);
  const [patientMedications, setPatientMedications] = useState(patient.medications);
  const [patientTreatments, setPatientTreatments] = useState(patient.treatments);
  const [patientLabs, setPatientLabs] = useState(patient.labReports);
  const [patientNotes, setPatientNotes] = useState(patient.nursingNotes);

  const handleAddVitals = (newVitals: any) => {
    setPatientVitals([newVitals, ...patientVitals]);
  };

  const handleAddMedication = (newMedication: any) => {
    const medicationWithId = {
      id: patientMedications.length + 1,
      ...newMedication,
      endDate: newMedication.startDate, // Will be calculated based on duration
      status: 'active'
    };
    setPatientMedications([medicationWithId, ...patientMedications]);
  };

  const handleAddTreatment = (newTreatment: any) => {
    const treatmentWithId = {
      id: patientTreatments.length + 1,
      doctor: newTreatment.performedBy,
      notes: newTreatment.description + '\nOutcome: ' + newTreatment.outcome,
      ...newTreatment
    };
    setPatientTreatments([treatmentWithId, ...patientTreatments]);
  };

  const handleAddLabReport = (newLab: any) => {
    const labWithId = {
      id: patientLabs.length + 1,
      result: newLab.results,
      normalRange: 'Refer to report',
      testName: newLab.testName,
      status: newLab.status.toLowerCase(),
      date: newLab.date,
      attachmentName: newLab.attachmentName,
      attachmentFile: newLab.attachmentFile
    };
    setPatientLabs([labWithId, ...patientLabs]);
  };

  const handleAddNursingNote = (newNote: any) => {
    const noteWithId = {
      id: patientNotes.length + 1,
      note: newNote.notes + '\nActions: ' + newNote.actionTaken,
      shift: newNote.shift,
      ...newNote
    };
    setPatientNotes([noteWithId, ...patientNotes]);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'vitals', label: 'Vitals', icon: Activity },
    { id: 'medications', label: 'Medications', icon: Pill },
    { id: 'treatments', label: 'Treatments', icon: Stethoscope },
    { id: 'labs', label: 'Lab Reports', icon: ClipboardList },
    { id: 'notes', label: 'Nursing Notes', icon: Edit },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto"
    >
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white text-xl">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="text-2xl text-white">{patient.name}</h2>
                <p className="text-purple-100 text-sm">
                  {patient.patientId} • {patient.age}Y, {patient.gender} • Room {patient.roomNumber}/{patient.bedNumber}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onExportDischarge}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all"
              >
                <Download size={18} />
                <span>Export Summary</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all"
              >
                <X size={20} />
              </motion.button>
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-xs text-purple-100 mb-1">Admitted</p>
              <p className="text-white">{patient.admissionDate}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-xs text-purple-100 mb-1">Doctor</p>
              <p className="text-white text-sm">{patient.doctorInCharge}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-xs text-purple-100 mb-1">Diagnosis</p>
              <p className="text-white text-sm">{patient.diagnosis}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-xs text-purple-100 mb-1">Ward</p>
              <p className="text-white">{patient.ward}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ y: -2 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 transition-all ${
                  activeTab === tab.id
                    ? 'border-b-2 border-purple-500 text-purple-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 max-h-[calc(100vh-400px)] overflow-y-auto">
          {activeTab === 'overview' && <OverviewTab patient={{...patient, vitals: patientVitals}} />}
          {activeTab === 'vitals' && <VitalsTab patient={{...patient, vitals: patientVitals}} onRecordVitals={() => setShowVitalsModal(true)} />}
          {activeTab === 'medications' && <MedicationsTab patient={{...patient, medications: patientMedications}} onAddMedication={() => setShowMedicationModal(true)} />}
          {activeTab === 'treatments' && <TreatmentsTab patient={{...patient, treatments: patientTreatments}} onAddTreatment={() => setShowTreatmentModal(true)} />}
          {activeTab === 'labs' && <LabsTab patient={{...patient, labReports: patientLabs}} onAddLabReport={() => setShowLabReportModal(true)} />}
          {activeTab === 'notes' && <NotesTab patient={{...patient, nursingNotes: patientNotes}} onAddNote={() => setShowNursingNoteModal(true)} />}
        </div>
      </div>

      {/* Modals */}
      <RecordVitalsModal
        isOpen={showVitalsModal}
        onClose={() => setShowVitalsModal(false)}
        onSubmit={handleAddVitals}
      />
      <AddMedicationModal
        isOpen={showMedicationModal}
        onClose={() => setShowMedicationModal(false)}
        onSubmit={handleAddMedication}
      />
      <AddTreatmentModal
        isOpen={showTreatmentModal}
        onClose={() => setShowTreatmentModal(false)}
        onSubmit={handleAddTreatment}
      />
      <AddLabReportModal
        isOpen={showLabReportModal}
        onClose={() => setShowLabReportModal(false)}
        onSubmit={handleAddLabReport}
        doctors={doctorsList}
      />
      <AddNursingNoteModal
        isOpen={showNursingNoteModal}
        onClose={() => setShowNursingNoteModal(false)}
        onSubmit={handleAddNursingNote}
      />
    </motion.div>
  );
}

// Tab Components
function OverviewTab({ patient }: { patient: AdmittedPatient }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200/50">
          <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
            <User size={20} className="text-purple-600" />
            Personal Information
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Phone:</span>
              <span className="text-slate-900">{patient.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Email:</span>
              <span className="text-slate-900">{patient.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Address:</span>
              <span className="text-slate-900 text-right">{patient.address}</span>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-200/50">
          <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Phone size={20} className="text-red-600" />
            Emergency Contact
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Name:</span>
              <span className="text-slate-900">{patient.emergencyContact.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Relation:</span>
              <span className="text-slate-900">{patient.emergencyContact.relation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Phone:</span>
              <span className="text-slate-900">{patient.emergencyContact.phone}</span>
            </div>
          </div>
        </div>

        {/* Insurance */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200/50">
          <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Shield size={20} className="text-blue-600" />
            Insurance Information
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Provider:</span>
              <span className="text-slate-900">{patient.insurance.provider}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Policy No:</span>
              <span className="text-slate-900">{patient.insurance.policyNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Valid Until:</span>
              <span className="text-slate-900">{patient.insurance.validity}</span>
            </div>
          </div>
        </div>

        {/* Latest Vitals */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200/50">
          <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Activity size={20} className="text-green-600" />
            Latest Vitals
          </h3>
          {patient.vitals[0] && (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Temperature:</span>
                <span className="text-slate-900">{patient.vitals[0].temperature}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">BP:</span>
                <span className="text-slate-900">{patient.vitals[0].bloodPressure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Heart Rate:</span>
                <span className="text-slate-900">{patient.vitals[0].heartRate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">SpO2:</span>
                <span className="text-slate-900">{patient.vitals[0].oxygenSaturation}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VitalsTab({ patient, onRecordVitals }: { patient: AdmittedPatient; onRecordVitals: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-slate-900">Vital Signs History</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRecordVitals}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
        >
          <Plus size={18} />
          Record Vitals
        </motion.button>
      </div>

      {patient.vitals.map((vital, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-slate-50 rounded-2xl p-6 border border-slate-200"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-900 font-medium">{vital.date}</p>
              <p className="text-sm text-slate-600">{vital.time}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="flex items-center gap-2">
              <Thermometer size={18} className="text-red-500" />
              <div>
                <p className="text-xs text-slate-600">Temperature</p>
                <p className="text-slate-900">{vital.temperature}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Heart size={18} className="text-pink-500" />
              <div>
                <p className="text-xs text-slate-600">BP</p>
                <p className="text-slate-900">{vital.bloodPressure}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-blue-500" />
              <div>
                <p className="text-xs text-slate-600">Heart Rate</p>
                <p className="text-slate-900">{vital.heartRate}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-green-500" />
              <div>
                <p className="text-xs text-slate-600">Resp. Rate</p>
                <p className="text-slate-900">{vital.respiratoryRate}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Droplet size={18} className="text-cyan-500" />
              <div>
                <p className="text-xs text-slate-600">SpO2</p>
                <p className="text-slate-900">{vital.oxygenSaturation}</p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function MedicationsTab({ patient, onAddMedication }: { patient: AdmittedPatient; onAddMedication: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-slate-900">Current Medications</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddMedication}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
        >
          <Plus size={18} />
          Add Medication
        </motion.button>
      </div>

      {patient.medications.map((med, index) => (
        <motion.div
          key={med.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200/50"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Pill size={20} className="text-blue-600" />
                <h4 className="text-lg text-slate-900">{med.name}</h4>
                <span className={`px-3 py-1 rounded-lg text-xs ${
                  med.status === 'active' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {med.status}
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Dosage</p>
                  <p className="text-slate-900">{med.dosage}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Frequency</p>
                  <p className="text-slate-900">{med.frequency}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Start Date</p>
                  <p className="text-slate-900">{med.startDate}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">End Date</p>
                  <p className="text-slate-900">{med.endDate}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function TreatmentsTab({ patient, onAddTreatment }: { patient: AdmittedPatient; onAddTreatment: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-slate-900">Treatment History</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddTreatment}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
        >
          <Plus size={18} />
          Add Treatment
        </motion.button>
      </div>

      {patient.treatments.map((treatment, index) => (
        <motion.div
          key={treatment.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200/50"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Stethoscope size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg text-slate-900 mb-2">{treatment.procedure}</h4>
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Date</p>
                  <p className="text-slate-900">{treatment.date}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Time</p>
                  <p className="text-slate-900">{treatment.time}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Doctor</p>
                  <p className="text-slate-900">{treatment.doctor}</p>
                </div>
              </div>
              <div className="bg-white/60 rounded-lg p-3">
                <p className="text-xs text-slate-600 mb-1">Notes</p>
                <p className="text-slate-900 text-sm">{treatment.notes}</p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function LabsTab({ patient, onAddLabReport }: { patient: AdmittedPatient; onAddLabReport: () => void }) {
  const handleDownload = (lab: any) => {
    if (lab.attachmentFile) {
      // Download the attached file
      const url = URL.createObjectURL(lab.attachmentFile);
      const link = document.createElement('a');
      link.href = url;
      link.download = lab.attachmentName || 'lab-report.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      // Generate a mock PDF report for demonstration
      const reportContent = `Lab Report: ${lab.testName}\nDate: ${lab.date}\nResult: ${lab.result}\nNormal Range: ${lab.normalRange}\nStatus: ${lab.status}`;
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${lab.testName.replace(/\s+/g, '_')}_${lab.date}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-slate-900">Laboratory Reports</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddLabReport}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
        >
          <Plus size={18} />
          Add Lab Report
        </motion.button>
      </div>

      {patient.labReports.map((lab, index) => (
        <motion.div
          key={lab.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-200/50"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <ClipboardList size={20} className="text-orange-600" />
                <h4 className="text-lg text-slate-900">{lab.testName}</h4>
                <span className={`px-3 py-1 rounded-lg text-xs ${
                  lab.status === 'completed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {lab.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Date</p>
                  <p className="text-slate-900">{lab.date}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Result</p>
                  <p className="text-slate-900 font-medium">{lab.result}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Normal Range</p>
                  <p className="text-slate-900">{lab.normalRange}</p>
                </div>
              </div>
              {lab.attachmentName && (
                <div className="mt-4 p-3 bg-white/60 rounded-lg flex items-center gap-2">
                  <Download size={16} className="text-orange-600" />
                  <span className="text-sm text-slate-700">Attachment: {lab.attachmentName}</span>
                </div>
              )}
            </div>
            <motion.button
              onClick={() => handleDownload(lab)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-orange-100 rounded-lg transition-colors"
              title={lab.attachmentFile ? "Download attachment" : "Download lab report"}
            >
              <Download size={18} className="text-orange-600" />
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function NotesTab({ patient, onAddNote }: { patient: AdmittedPatient; onAddNote: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-slate-900">Nursing Notes</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddNote}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
        >
          <Plus size={18} />
          Add Note
        </motion.button>
      </div>

      {patient.nursingNotes.map((note, index) => (
        <motion.div
          key={note.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200/50"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm">
              {note.nurse.split(' ')[1]?.[0] || 'N'}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-slate-900 font-medium">{note.nurse}</p>
                  <p className="text-xs text-slate-600">{note.date} at {note.time}</p>
                </div>
              </div>
              <p className="text-slate-700">{note.note}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}