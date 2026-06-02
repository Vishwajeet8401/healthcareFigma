import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualification: string;
}

interface SearchableDoctorDropdownProps {
  label: string;
  placeholder: string;
  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  onSelectDoctor: (doctor: Doctor | null) => void;
  filterSpecialty?: string;
  excludeSpecialty?: string;
}

export function SearchableDoctorDropdown({
  label,
  placeholder,
  doctors,
  selectedDoctor,
  onSelectDoctor,
  filterSpecialty,
  excludeSpecialty
}: SearchableDoctorDropdownProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter doctors based on search query and specialty filters
  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterSpecialty ? doc.specialty === filterSpecialty : true;
    const excludesSpecialty = excludeSpecialty ? doc.specialty !== excludeSpecialty : true;
    return matchesSearch && matchesFilter && excludesSpecialty;
  });

  const handleSelectDoctor = (doctor: Doctor) => {
    onSelectDoctor(doctor);
    setSearchQuery('');
    setShowDropdown(false);
  };

  const handleClearDoctor = () => {
    onSelectDoctor(null);
    setSearchQuery('');
  };

  return (
    <div className="relative">
      <label className="block text-sm text-slate-600 mb-2">{label}</label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder={placeholder}
          value={selectedDoctor ? selectedDoctor.name : searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            onSelectDoctor(null);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => {
            // Delay to allow click on dropdown items
            setTimeout(() => setShowDropdown(false), 200);
          }}
          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
        />
      </div>
      
      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && searchQuery && !selectedDoctor && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-20 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto modal-scrollbar"
          >
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map(doctor => (
                <motion.div
                  key={doctor.id}
                  whileHover={{ backgroundColor: '#f1f5f9' }}
                  onMouseDown={() => handleSelectDoctor(doctor)}
                  className="p-3 cursor-pointer border-b border-slate-100 last:border-0"
                >
                  <p className="text-slate-900">{doctor.name}</p>
                  <p className="text-xs text-slate-500">{doctor.specialty} • {doctor.qualification}</p>
                </motion.div>
              ))
            ) : (
              <div className="p-4 text-center text-slate-500">
                <p className="text-sm">No doctors found</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Doctor Card */}
      {selectedDoctor && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-2 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-900">{selectedDoctor.name}</p>
              <p className="text-xs text-slate-600">{selectedDoctor.specialty} • {selectedDoctor.qualification}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClearDoctor}
              className="p-2 bg-white rounded-lg hover:bg-indigo-100 transition-colors"
            >
              <X size={16} className="text-indigo-600" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
