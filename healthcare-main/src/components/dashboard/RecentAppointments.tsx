import { motion } from 'motion/react';
import { Calendar, Clock, User, CheckCircle, XCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ViewType } from '../../App';
import { useState } from 'react';

interface RecentAppointmentsProps {
  setCurrentView: (view: ViewType) => void;
}

const appointments = [
  {
    id: 1,
    patient: 'John Anderson',
    doctor: 'Dr. Sarah Johnson',
    time: '09:00 AM',
    branch: 'Main Branch',
    status: 'completed',
    type: 'Consultation'
  },
  {
    id: 2,
    patient: 'Emily Chen',
    doctor: 'Dr. Michael Brown',
    time: '10:30 AM',
    branch: 'Northside',
    status: 'in-progress',
    type: 'Treatment'
  },
  {
    id: 3,
    patient: 'Robert Williams',
    doctor: 'Dr. Sarah Johnson',
    time: '11:00 AM',
    branch: 'Main Branch',
    status: 'scheduled',
    type: 'Follow-up'
  },
  {
    id: 4,
    patient: 'Maria Garcia',
    doctor: 'Dr. James Lee',
    time: '02:00 PM',
    branch: 'Eastside',
    status: 'scheduled',
    type: 'Surgery'
  },
  {
    id: 5,
    patient: 'David Smith',
    doctor: 'Dr. Michael Brown',
    time: '03:30 PM',
    branch: 'Westside',
    status: 'cancelled',
    type: 'Consultation'
  },
];

export function RecentAppointments({ setCurrentView }: RecentAppointmentsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const totalPages = Math.ceil(appointments.length / itemsPerPage);
  const currentAppointments = appointments.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePageSizeChange = (newSize: number) => {
    setItemsPerPage(newSize);
    setCurrentPage(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"
          >
            <Calendar size={24} className="text-white" />
          </motion.div>
          <div>
            <h3 className="text-slate-900 text-xl">Today's Appointments</h3>
            <p className="text-slate-500 text-sm">Recent and upcoming appointments</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
          onClick={() => setCurrentView('appointments')}
        >
          View All
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 text-slate-600 text-sm">Patient</th>
              <th className="text-left py-3 px-4 text-slate-600 text-sm">Doctor</th>
              <th className="text-left py-3 px-4 text-slate-600 text-sm">Time</th>
              <th className="text-left py-3 px-4 text-slate-600 text-sm">Branch</th>
              <th className="text-left py-3 px-4 text-slate-600 text-sm">Type</th>
              <th className="text-left py-3 px-4 text-slate-600 text-sm">Status</th>
            </tr>
          </thead>
          <tbody>
            {currentAppointments.map((appointment, index) => (
              <motion.tr
                key={appointment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ backgroundColor: 'rgba(241, 245, 249, 0.5)' }}
                className="border-b border-slate-100 cursor-pointer"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white">
                      {appointment.patient.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-slate-900">{appointment.patient}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-700">{appointment.doctor}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Clock size={16} className="text-slate-400" />
                    {appointment.time}
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-700">{appointment.branch}</td>
                <td className="py-4 px-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                    {appointment.type}
                  </span>
                </td>
                <td className="py-4 px-4">
                  {appointment.status === 'completed' && (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle size={18} />
                      <span className="text-sm">Completed</span>
                    </div>
                  )}
                  {appointment.status === 'in-progress' && (
                    <div className="flex items-center gap-2 text-blue-600">
                      <AlertCircle size={18} />
                      <span className="text-sm">In Progress</span>
                    </div>
                  )}
                  {appointment.status === 'scheduled' && (
                    <div className="flex items-center gap-2 text-orange-600">
                      <Clock size={18} />
                      <span className="text-sm">Scheduled</span>
                    </div>
                  )}
                  {appointment.status === 'cancelled' && (
                    <div className="flex items-center gap-2 text-red-600">
                      <XCircle size={18} />
                      <span className="text-sm">Cancelled</span>
                    </div>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4">
        <div className="flex items-center gap-4">
          <p className="text-slate-600 text-sm">
            Showing {startIndex + 1}-{Math.min(endIndex, appointments.length)} of {appointments.length} appointments
          </p>
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-600">Show:</label>
            <select
              value={itemsPerPage}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
            </select>
            <span className="text-sm text-slate-600">per page</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </button>
          <span className="mx-4 text-slate-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}