import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Activity } from 'lucide-react';

interface SurgeryType {
  id: number;
  name: string;
  category: string;
  estimatedDuration: string;
  description: string;
}

interface SearchableSurgeryTypeDropdownProps {
  label: string;
  placeholder: string;
  surgeryTypes: SurgeryType[];
  selectedSurgeryType: SurgeryType | null;
  onSelectSurgeryType: (surgeryType: SurgeryType | null) => void;
}

export function SearchableSurgeryTypeDropdown({
  label,
  placeholder,
  surgeryTypes,
  selectedSurgeryType,
  onSelectSurgeryType
}: SearchableSurgeryTypeDropdownProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter surgery types based on search query
  const filteredSurgeryTypes = surgeryTypes.filter(type =>
    type.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    type.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectSurgeryType = (surgeryType: SurgeryType) => {
    onSelectSurgeryType(surgeryType);
    setSearchQuery('');
    setShowDropdown(false);
  };

  const handleClearSurgeryType = () => {
    onSelectSurgeryType(null);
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
          value={selectedSurgeryType ? selectedSurgeryType.name : searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            onSelectSurgeryType(null);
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
        {showDropdown && searchQuery && !selectedSurgeryType && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-20 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto modal-scrollbar"
          >
            {filteredSurgeryTypes.length > 0 ? (
              filteredSurgeryTypes.map(surgeryType => (
                <motion.div
                  key={surgeryType.id}
                  whileHover={{ backgroundColor: '#f1f5f9' }}
                  onMouseDown={() => handleSelectSurgeryType(surgeryType)}
                  className="p-3 cursor-pointer border-b border-slate-100 last:border-0"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-slate-900">{surgeryType.name}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {surgeryType.category} • {surgeryType.estimatedDuration}
                      </p>
                      {surgeryType.description && (
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">{surgeryType.description}</p>
                      )}
                    </div>
                    <Activity size={16} className="text-indigo-400 ml-2 flex-shrink-0" />
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="p-4 text-center text-slate-500">
                <Activity size={32} className="mx-auto mb-2 text-slate-300" />
                <p className="text-sm">No surgery types found</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Surgery Type Card */}
      {selectedSurgeryType && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-2 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-900">{selectedSurgeryType.name}</p>
              <p className="text-xs text-slate-600">
                {selectedSurgeryType.category} • {selectedSurgeryType.estimatedDuration}
              </p>
              {selectedSurgeryType.description && (
                <p className="text-xs text-slate-500 mt-1">{selectedSurgeryType.description}</p>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClearSurgeryType}
              className="p-2 bg-white rounded-lg hover:bg-indigo-100 transition-colors flex-shrink-0 ml-2"
            >
              <X size={16} className="text-indigo-600" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
