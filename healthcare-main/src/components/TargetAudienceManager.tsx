import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Plus,
  X,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  Target,
  Filter,
  Search,
  UserCheck
} from 'lucide-react';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';

interface TargetAudience {
  id: string;
  name: string;
  description: string;
  count: number;
  criteria: string;
  createdDate: string;
  selectedPatientIds?: number[];
}

interface TargetAudienceManagerProps {
  onClose: () => void;
  audiences: TargetAudience[];
  onAudienceCreated: (audience: TargetAudience) => void;
}

export function TargetAudienceManager({ onClose, audiences: initialAudiences, onAudienceCreated }: TargetAudienceManagerProps) {
  const [audiences, setAudiences] = useState<TargetAudience[]>(initialAudiences);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedAudience, setSelectedAudience] = useState<TargetAudience | null>(null);
  const [audienceToDelete, setAudienceToDelete] = useState<TargetAudience | null>(null);
  const [showPatientSelector, setShowPatientSelector] = useState(false);
  const [selectedPatientIds, setSelectedPatientIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    criteria: 'all-patients'
  });

  // Mock patient data
  const mockPatients = [
    { id: 1, name: 'John Smith', age: 45, gender: 'Male', phone: '+1 234-567-8901', email: 'john@example.com', status: 'Active' },
    { id: 2, name: 'Sarah Johnson', age: 32, gender: 'Female', phone: '+1 234-567-8902', email: 'sarah@example.com', status: 'Active' },
    { id: 3, name: 'Michael Brown', age: 58, gender: 'Male', phone: '+1 234-567-8903', email: 'michael@example.com', status: 'Active' },
    { id: 4, name: 'Emily Davis', age: 29, gender: 'Female', phone: '+1 234-567-8904', email: 'emily@example.com', status: 'Active' },
    { id: 5, name: 'David Wilson', age: 41, gender: 'Male', phone: '+1 234-567-8905', email: 'david@example.com', status: 'Active' },
    { id: 6, name: 'Jennifer Martinez', age: 36, gender: 'Female', phone: '+1 234-567-8906', email: 'jennifer@example.com', status: 'Active' },
    { id: 7, name: 'Robert Anderson', age: 52, gender: 'Male', phone: '+1 234-567-8907', email: 'robert@example.com', status: 'Active' },
    { id: 8, name: 'Lisa Taylor', age: 27, gender: 'Female', phone: '+1 234-567-8908', email: 'lisa@example.com', status: 'Active' },
    { id: 9, name: 'James Thomas', age: 63, gender: 'Male', phone: '+1 234-567-8909', email: 'james@example.com', status: 'Active' },
    { id: 10, name: 'Patricia White', age: 38, gender: 'Female', phone: '+1 234-567-8910', email: 'patricia@example.com', status: 'Active' },
    { id: 11, name: 'Christopher Harris', age: 44, gender: 'Male', phone: '+1 234-567-8911', email: 'chris@example.com', status: 'Active' },
    { id: 12, name: 'Mary Clark', age: 55, gender: 'Female', phone: '+1 234-567-8912', email: 'mary@example.com', status: 'Active' },
    { id: 13, name: 'Daniel Lewis', age: 31, gender: 'Male', phone: '+1 234-567-8913', email: 'daniel@example.com', status: 'Active' },
    { id: 14, name: 'Barbara Robinson', age: 48, gender: 'Female', phone: '+1 234-567-8914', email: 'barbara@example.com', status: 'Active' },
    { id: 15, name: 'Matthew Walker', age: 39, gender: 'Male', phone: '+1 234-567-8915', email: 'matthew@example.com', status: 'Active' },
  ];

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery)
  );

  const handlePatientToggle = (patientId: number) => {
    setSelectedPatientIds(prev =>
      prev.includes(patientId)
        ? prev.filter(id => id !== patientId)
        : [...prev, patientId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPatientIds.length === filteredPatients.length) {
      setSelectedPatientIds([]);
    } else {
      setSelectedPatientIds(filteredPatients.map(p => p.id));
    }
  };

  const handleAdd = () => {
    const newAudience: TargetAudience = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      criteria: formData.criteria,
      count: formData.criteria === 'custom-patient-selection' ? selectedPatientIds.length : Math.floor(Math.random() * 1000) + 100,
      createdDate: new Date().toISOString().split('T')[0],
      selectedPatientIds: formData.criteria === 'custom-patient-selection' ? selectedPatientIds : undefined
    };
    
    setAudiences([...audiences, newAudience]);
    onAudienceCreated(newAudience);
    setShowAddModal(false);
    setShowPatientSelector(false);
    setFormData({ name: '', description: '', criteria: 'all-patients' });
    setSelectedPatientIds([]);
    setSearchQuery('');
  };

  const handleEdit = (audience: TargetAudience) => {
    setSelectedAudience(audience);
    setFormData({
      name: audience.name,
      description: audience.description,
      criteria: audience.criteria
    });
    if (audience.selectedPatientIds) {
      setSelectedPatientIds(audience.selectedPatientIds);
    }
    setShowEditModal(true);
  };

  const handleUpdate = () => {
    if (selectedAudience) {
      const updatedAudiences = audiences.map(a =>
        a.id === selectedAudience.id
          ? { 
              ...a, 
              name: formData.name, 
              description: formData.description, 
              criteria: formData.criteria,
              count: formData.criteria === 'custom-patient-selection' ? selectedPatientIds.length : a.count,
              selectedPatientIds: formData.criteria === 'custom-patient-selection' ? selectedPatientIds : undefined
            }
          : a
      );
      setAudiences(updatedAudiences);
      setShowEditModal(false);
      setShowPatientSelector(false);
      setSelectedAudience(null);
      setFormData({ name: '', description: '', criteria: 'all-patients' });
      setSelectedPatientIds([]);
      setSearchQuery('');
    }
  };

  const handleDeleteClick = (audience: TargetAudience) => {
    setAudienceToDelete(audience);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (audienceToDelete) {
      setAudiences(audiences.filter(a => a.id !== audienceToDelete.id));
      setAudienceToDelete(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl modal-scrollbar"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-indigo-500 to-purple-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Users size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Target Audience Lists</h2>
                <p className="text-white/80 text-sm">Create and manage audience segments</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 rounded-xl shadow-lg hover:shadow-xl"
              >
                <Plus size={18} />
                <span>New List</span>
              </motion.button>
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
        </div>

        {/* Audience Lists */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {audiences.map((audience, index) => (
              <motion.div
                key={audience.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-slate-50 to-indigo-50 border border-indigo-200 rounded-2xl p-5 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Target size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg text-slate-900">{audience.name}</h3>
                      <p className="text-sm text-slate-600">{audience.description}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-indigo-600" />
                    <span className="text-2xl text-slate-900">{audience.count}</span>
                    <span className="text-sm text-slate-600">contacts</span>
                  </div>
                  <span className="text-xs text-slate-500">{audience.createdDate}</span>
                </div>

                <div className="mb-4 p-3 bg-white rounded-xl">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Filter size={14} />
                    <span>Criteria: {audience.criteria}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEdit(audience)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors"
                  >
                    <Edit size={14} />
                    <span className="text-sm">Edit</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDeleteClick(audience)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
                  >
                    <Trash2 size={14} />
                    <span className="text-sm">Delete</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {(showAddModal || showEditModal) && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6"
              >
                <h3 className="text-xl text-slate-900 mb-4">
                  {showAddModal ? 'Create New Audience List' : 'Edit Audience List'}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">List Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g., Premium Patients"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Brief description of this audience"
                      rows={2}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Filter Criteria *</label>
                    <select
                      value={formData.criteria}
                      onChange={(e) => {
                        setFormData({...formData, criteria: e.target.value});
                        if (e.target.value === 'custom-patient-selection') {
                          setShowPatientSelector(true);
                        }
                      }}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    >
                      <option value="all-patients">All Patients</option>
                      <option value="premium-patients">Premium Patients</option>
                      <option value="new-patients">New Patients (Last 3 months)</option>
                      <option value="families-with-children">Families with Children</option>
                      <option value="senior-citizens">Senior Citizens (60+)</option>
                      <option value="chronic-conditions">Patients with Chronic Conditions</option>
                      <option value="pregnant-women">Pregnant Women & New Mothers</option>
                      <option value="inactive-patients">Inactive Patients (6+ months)</option>
                      <option value="custom-patient-selection">Custom Patient Selection</option>
                    </select>
                  </div>

                  {/* Show selected patients count for custom selection */}
                  {formData.criteria === 'custom-patient-selection' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <UserCheck size={18} className="text-indigo-600" />
                          <span className="text-slate-900">{selectedPatientIds.length} patients selected</span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowPatientSelector(true)}
                          className="px-3 py-1.5 bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-600 transition-colors"
                        >
                          {selectedPatientIds.length === 0 ? 'Select Patients' : 'Edit Selection'}
                        </motion.button>
                      </div>
                      {selectedPatientIds.length === 0 && (
                        <p className="text-sm text-slate-600">Click "Select Patients" to choose target audience</p>
                      )}
                    </motion.div>
                  )}
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowAddModal(false);
                      setShowEditModal(false);
                      setSelectedPatientIds([]);
                      setFormData({ name: '', description: '', criteria: 'all-patients' });
                    }}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (formData.criteria === 'custom-patient-selection' && selectedPatientIds.length === 0) {
                        alert('Please select at least one patient for custom audience');
                        return;
                      }
                      showAddModal ? handleAdd() : handleUpdate();
                    }}
                    disabled={formData.criteria === 'custom-patient-selection' && selectedPatientIds.length === 0}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle size={18} />
                      {showAddModal ? 'Create' : 'Update'}
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Patient Selector */}
        <AnimatePresence>
          {showPatientSelector && (
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl text-white">Select Target Patients</h3>
                      <p className="text-white/80 text-sm mt-1">Choose patients for your custom audience</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="px-4 py-2 bg-white/20 rounded-xl backdrop-blur-sm">
                        <div className="flex items-center gap-2">
                          <UserCheck size={18} className="text-white" />
                          <span className="text-white">{selectedPatientIds.length} selected</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, email, or phone number..."
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>

                  {/* Action Bar */}
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Users size={18} className="text-indigo-600" />
                        <span className="text-slate-700">Showing {filteredPatients.length} patients</span>
                      </div>
                      <div className="h-4 w-px bg-slate-300" />
                      <div className="flex items-center gap-2">
                        <UserCheck size={18} className="text-purple-600" />
                        <span className="text-slate-700">{selectedPatientIds.length} selected</span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSelectAll}
                      className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors text-sm"
                    >
                      {selectedPatientIds.length === filteredPatients.length ? 'Unselect All' : 'Select All'}
                    </motion.button>
                  </div>

                  {/* Patient List with Custom Scrollbar */}
                  <div className="max-h-[40vh] overflow-y-auto modal-scrollbar">
                    {filteredPatients.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                          <Search size={32} className="text-slate-400" />
                        </div>
                        <h4 className="text-lg text-slate-900 mb-2">No patients found</h4>
                        <p className="text-sm text-slate-600">Try adjusting your search criteria</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredPatients.map((patient, index) => (
                          <motion.div
                            key={patient.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.02 }}
                            onClick={() => handlePatientToggle(patient.id)}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                              selectedPatientIds.includes(patient.id)
                                ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-400'
                                : 'bg-white border-slate-200 hover:border-indigo-300'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className="flex-shrink-0">
                                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                                  selectedPatientIds.includes(patient.id)
                                    ? 'bg-indigo-500 border-indigo-500'
                                    : 'bg-white border-slate-300'
                                }`}>
                                  {selectedPatientIds.includes(patient.id) && (
                                    <CheckCircle size={16} className="text-white" />
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex-1 grid grid-cols-4 gap-4">
                                <div>
                                  <p className="text-sm text-slate-500">Name</p>
                                  <p className="text-slate-900">{patient.name}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-slate-500">Email</p>
                                  <p className="text-slate-900 text-sm">{patient.email}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-slate-500">Phone</p>
                                  <p className="text-slate-900">{patient.phone}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-slate-500">Status</p>
                                  <span className="inline-flex px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs">
                                    {patient.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="border-t border-slate-200 p-6 bg-slate-50">
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setShowPatientSelector(false);
                        setSearchQuery('');
                      }}
                      className="flex-1 px-6 py-3 bg-white border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setShowPatientSelector(false);
                        setSearchQuery('');
                      }}
                      disabled={selectedPatientIds.length === 0}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
                        Confirm Selection ({selectedPatientIds.length})
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation */}
        <DeleteConfirmDialog
          isOpen={showDeleteDialog}
          onClose={() => {
            setShowDeleteDialog(false);
            setAudienceToDelete(null);
          }}
          onConfirm={handleDeleteConfirm}
          title="Delete Audience List"
          message="Are you sure you want to delete this audience list? This action cannot be undone."
          itemName={audienceToDelete?.name}
        />
      </motion.div>
    </div>
  );
}