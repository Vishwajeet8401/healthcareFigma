import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, CheckCircle, Package, Edit2, Hash, Calendar, DollarSign } from 'lucide-react';

interface AddUnitTypeModalProps {
  show: boolean;
  onClose: () => void;
  unitTypes: string[];
  newUnitTypeName: string;
  setNewUnitTypeName: (value: string) => void;
  onAdd: (unitType: string) => void;
}

interface AddStorageLocationModalProps {
  show: boolean;
  onClose: () => void;
  storageLocations: string[];
  newStorageLocationName: string;
  setNewStorageLocationName: (value: string) => void;
  onAdd: (location: string) => void;
}

interface RestockModalProps {
  show: boolean;
  onClose: () => void;
  selectedItem: any;
}

interface EditModalProps {
  show: boolean;
  onClose: () => void;
  selectedItem: any;
  categories: any[];
  unitTypes: string[];
  storageLocations: string[];
}

export function AddUnitTypeModal({
  show,
  onClose,
  unitTypes,
  newUnitTypeName,
  setNewUnitTypeName,
  onAdd
}: AddUnitTypeModalProps) {
  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Plus size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white">Add Unit Type</h3>
                    <p className="text-white/80 text-sm">Create new measurement unit</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    onClose();
                    setNewUnitTypeName('');
                  }}
                  className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X size={20} className="text-white" />
                </motion.button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm text-slate-600 mb-2">Unit Type Name *</label>
                <input
                  type="text"
                  value={newUnitTypeName}
                  onChange={(e) => setNewUnitTypeName(e.target.value)}
                  placeholder="e.g., Kilograms, Liters, Cartons"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && newUnitTypeName.trim()) {
                      onAdd(newUnitTypeName.trim());
                      setNewUnitTypeName('');
                    }
                  }}
                />
                <p className="text-xs text-slate-500 mt-2">Press Enter or click Add to save</p>
              </div>

              {newUnitTypeName.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-200"
                >
                  <p className="text-xs text-slate-600 mb-1">Preview:</p>
                  <p className="text-slate-900">{newUnitTypeName}</p>
                </motion.div>
              )}

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onClose();
                    setNewUnitTypeName('');
                  }}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (newUnitTypeName.trim()) {
                      onAdd(newUnitTypeName.trim());
                      setNewUnitTypeName('');
                    }
                  }}
                  disabled={!newUnitTypeName.trim()}
                  className={`flex-1 px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                    newUnitTypeName.trim()
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg hover:shadow-xl'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle size={18} />
                  <span>Add Unit Type</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function AddStorageLocationModal({
  show,
  onClose,
  storageLocations,
  newStorageLocationName,
  setNewStorageLocationName,
  onAdd
}: AddStorageLocationModalProps) {
  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Plus size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white">Add Storage Location</h3>
                    <p className="text-white/80 text-sm">Create new storage location</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    onClose();
                    setNewStorageLocationName('');
                  }}
                  className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X size={20} className="text-white" />
                </motion.button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm text-slate-600 mb-2">Location Name *</label>
                <input
                  type="text"
                  value={newStorageLocationName}
                  onChange={(e) => setNewStorageLocationName(e.target.value)}
                  placeholder="e.g., Main Warehouse - Shelf C, Cold Storage Room 3"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && newStorageLocationName.trim()) {
                      onAdd(newStorageLocationName.trim());
                      setNewStorageLocationName('');
                    }
                  }}
                />
                <p className="text-xs text-slate-500 mt-2">Press Enter or click Add to save</p>
              </div>

              {newStorageLocationName.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-200"
                >
                  <p className="text-xs text-slate-600 mb-1">Preview:</p>
                  <p className="text-slate-900">{newStorageLocationName}</p>
                </motion.div>
              )}

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onClose();
                    setNewStorageLocationName('');
                  }}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (newStorageLocationName.trim()) {
                      onAdd(newStorageLocationName.trim());
                      setNewStorageLocationName('');
                    }
                  }}
                  disabled={!newStorageLocationName.trim()}
                  className={`flex-1 px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                    newStorageLocationName.trim()
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg hover:shadow-xl'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle size={18} />
                  <span>Add Location</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function RestockModal({ show, onClose, selectedItem }: RestockModalProps) {
  return (
    <AnimatePresence>
      {show && selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Package size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white">Restock Item</h3>
                    <p className="text-white/80 text-sm">{selectedItem.name}</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X size={20} className="text-white" />
                </motion.button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-600 mb-1">Current Stock</p>
                  <p className="text-2xl text-slate-900">{selectedItem.currentStock}</p>
                  <p className="text-xs text-slate-500">{selectedItem.unit}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-600 mb-1">Minimum Stock</p>
                  <p className="text-2xl text-slate-900">{selectedItem.minStock}</p>
                  <p className="text-xs text-slate-500">{selectedItem.unit}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-600 mb-1">Unit Cost</p>
                  <p className="text-2xl text-slate-900">₹{selectedItem.cost}</p>
                  <p className="text-xs text-slate-500">per {selectedItem.unit}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Quantity to Add *</label>
                  <div className="relative">
                    <Hash size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      placeholder="Enter quantity"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Batch Number</label>
                  <input
                    type="text"
                    placeholder="Enter batch number"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Total Cost (₹)</label>
                  <div className="relative">
                    <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      placeholder="Auto-calculated"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Restock Date *</label>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="date"
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-2">Notes</label>
                <textarea
                  rows={2}
                  placeholder="Add any notes about this restock..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-sm text-green-900">
                  💡 <strong>Tip:</strong> Stock will be automatically updated after confirmation
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 bg-slate-50 p-6 rounded-b-3xl border-t border-slate-200">
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle size={20} />
                    Confirm Restock
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function EditModal({ show, onClose, selectedItem, categories, unitTypes, storageLocations }: EditModalProps) {
  if (!selectedItem) return null;

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
          >
            <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-500 to-cyan-500 p-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Edit2 size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white">Edit Stock Item</h3>
                    <p className="text-white/80 text-sm">{selectedItem.name}</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X size={20} className="text-white" />
                </motion.button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm text-slate-600 mb-2">Item Name *</label>
                <input
                  type="text"
                  defaultValue={selectedItem.name}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Current Stock *</label>
                  <input
                    type="number"
                    defaultValue={selectedItem.currentStock}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Minimum Stock *</label>
                  <input
                    type="number"
                    defaultValue={selectedItem.minStock}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Unit Type *</label>
                  <select
                    defaultValue={selectedItem.unit}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    {unitTypes.map((unit, idx) => (
                      <option key={idx} value={unit.toLowerCase()}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-2">Supplier Name *</label>
                <input
                  type="text"
                  defaultValue={selectedItem.supplier}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Unit Cost (₹) *</label>
                  <input
                    type="number"
                    defaultValue={selectedItem.cost}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Last Restocked Date</label>
                  <input
                    type="date"
                    defaultValue={selectedItem.lastRestocked}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-2">Storage Location</label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
                  {storageLocations.map((location, idx) => (
                    <option key={idx} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sticky bottom-0 bg-slate-50 p-6 rounded-b-3xl border-t border-slate-200">
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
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
  );
}