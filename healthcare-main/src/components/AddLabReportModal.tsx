import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, ClipboardList, Calendar, FileText, Upload, Paperclip, Plus } from 'lucide-react';
import { SearchableDoctorDropdown } from './SearchableDoctorDropdown';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualification: string;
}

interface AddLabReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (report: {
    date: string;
    testName: string;
    category: string;
    orderedBy: string;
    results: string;
    status: string;
    attachmentName?: string;
    attachmentFile?: File;
  }) => void;
  doctors: Doctor[];
}

export function AddLabReportModal({ isOpen, onClose, onSubmit, doctors }: AddLabReportModalProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    testName: '',
    category: '',
    orderedBy: '',
    results: '',
    status: 'Completed'
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Categories and Statuses management
  const [categories, setCategories] = useState<string[]>([
    'Hematology',
    'Biochemistry',
    'Microbiology',
    'Immunology',
    'Pathology',
    'Radiology',
    'Cardiology',
    'Urine Analysis',
    'Other'
  ]);
  const [statuses, setStatuses] = useState<string[]>([
    'Completed',
    'Pending',
    'In Progress'
  ]);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [showAddStatusModal, setShowAddStatusModal] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [newStatus, setNewStatus] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const reportData: any = { ...formData };
    
    // If file is attached, store the file object itself
    if (selectedFile) {
      reportData.attachmentName = selectedFile.name;
      reportData.attachmentFile = selectedFile; // Store the actual file object
    }
    
    onSubmit(reportData);
    onClose();
    
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      testName: '',
      category: '',
      orderedBy: '',
      results: '',
      status: 'Completed'
    });
    setSelectedFile(null);
    setSelectedDoctor(null);
  };

  const handleAddCategory = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (newCategory.trim()) {
      setCategories([...categories, newCategory.trim()]);
      setFormData({ ...formData, category: newCategory.trim() });
      setNewCategory('');
      setShowAddCategoryModal(false);
    }
  };

  const handleAddStatus = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (newStatus.trim()) {
      setStatuses([...statuses, newStatus.trim()]);
      setFormData({ ...formData, status: newStatus.trim() });
      setNewStatus('');
      setShowAddStatusModal(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 max-h-[95vh] flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-4 sm:p-6 rounded-t-3xl shrink-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0">
                <ClipboardList size={24} className="text-white sm:w-7 sm:h-7" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl text-white truncate">Add Lab Report</h2>
                <p className="text-orange-100 text-xs sm:text-sm truncate">Record laboratory test results</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all shrink-0"
            >
              <X size={20} />
            </motion.button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto flex-1">
          <div className="space-y-6">
            {/* Date */}
            <div>
              <label className="block text-sm text-slate-600 mb-2 flex items-center gap-2">
                <Calendar size={16} className="text-orange-500" />
                Test Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Test Name */}
            <div>
              <label className="block text-sm text-slate-600 mb-2">Test Name *</label>
              <input
                type="text"
                placeholder="e.g., Complete Blood Count (CBC)"
                value={formData.testName}
                onChange={(e) => setFormData({ ...formData, testName: e.target.value })}
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Category and Status */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Category *</label>
                <div className="flex gap-2">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowAddCategoryModal(true)}
                    className="px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                    title="Add custom category"
                  >
                    <Plus size={20} />
                  </motion.button>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-2">Status *</label>
                <div className="flex gap-2">
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    required
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowAddStatusModal(true)}
                    className="px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                    title="Add custom status"
                  >
                    <Plus size={20} />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Ordered By */}
            <SearchableDoctorDropdown
              label="Ordered By *"
              placeholder="Search for a doctor..."
              doctors={doctors}
              selectedDoctor={selectedDoctor}
              onSelectDoctor={(doctor) => {
                setSelectedDoctor(doctor);
                setFormData({ ...formData, orderedBy: doctor ? doctor.name : '' });
              }}
            />

            {/* Results */}
            <div>
              <label className="block text-sm text-slate-600 mb-2 flex items-center gap-2">
                <FileText size={16} className="text-orange-500" />
                Test Results *
              </label>
              <textarea
                placeholder="Enter detailed test results, values, and interpretations"
                value={formData.results}
                onChange={(e) => setFormData({ ...formData, results: e.target.value })}
                required
                rows={6}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
              />
              <p className="text-xs text-slate-500 mt-2">
                Include parameter names, values, reference ranges, and any abnormal findings
              </p>
            </div>

            {/* Attachment */}
            <div>
              <label className="block text-sm text-slate-600 mb-2 flex items-center gap-2">
                <Upload size={16} className="text-orange-500" />
                Attach Lab Report Document
              </label>
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type="file"
                    id="file-upload"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all cursor-pointer hover:bg-slate-100
                    file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm 
                    file:bg-orange-500 file:text-white file:cursor-pointer
                    hover:file:bg-orange-600"
                  />
                </div>
                {selectedFile && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-xl"
                  >
                    <Paperclip size={18} className="text-orange-600" />
                    <span className="text-sm text-slate-700 flex-1">{selectedFile.name}</span>
                    <span className="text-xs text-slate-500">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </span>
                  </motion.div>
                )}
                <p className="text-xs text-slate-500">
                  Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-4 mt-8">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Add Lab Report
              </span>
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Add Category Modal */}
      <AnimatePresence>
        {showAddCategoryModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 max-h-[95vh] flex flex-col"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-4 sm:p-6 rounded-t-3xl shrink-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0">
                      <ClipboardList size={24} className="text-white sm:w-7 sm:h-7" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-xl sm:text-2xl text-white truncate">Add Category</h2>
                      <p className="text-orange-100 text-xs sm:text-sm truncate">Add a new category for lab reports</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowAddCategoryModal(false)}
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all shrink-0"
                  >
                    <X size={20} />
                  </motion.button>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleAddCategory} className="p-4 sm:p-6 overflow-y-auto flex-1">
                <div className="space-y-6">
                  {/* Category Name */}
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Category Name *</label>
                    <input
                      type="text"
                      placeholder="e.g., Hematology"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex gap-4 mt-8">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowAddCategoryModal(false)}
                    className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle size={20} />
                      Add Category
                    </span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Status Modal */}
      <AnimatePresence>
        {showAddStatusModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 max-h-[95vh] flex flex-col"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-4 sm:p-6 rounded-t-3xl shrink-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0">
                      <ClipboardList size={24} className="text-white sm:w-7 sm:h-7" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-xl sm:text-2xl text-white truncate">Add Status</h2>
                      <p className="text-orange-100 text-xs sm:text-sm truncate">Add a new status for lab reports</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowAddStatusModal(false)}
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all shrink-0"
                  >
                    <X size={20} />
                  </motion.button>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleAddStatus} className="p-4 sm:p-6 overflow-y-auto flex-1">
                <div className="space-y-6">
                  {/* Status Name */}
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Status Name *</label>
                    <input
                      type="text"
                      placeholder="e.g., Completed"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex gap-4 mt-8">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowAddStatusModal(false)}
                    className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle size={20} />
                      Add Status
                    </span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}