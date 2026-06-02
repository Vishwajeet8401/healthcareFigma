import { motion } from 'motion/react';
import { AlertCircle, X } from 'lucide-react';

interface DeleteLabConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  labName: string;
  specialization: string;
}

export function DeleteLabConfirmDialog({ 
  isOpen, 
  onClose, 
  onConfirm, 
  labName,
  specialization 
}: DeleteLabConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-rose-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <AlertCircle size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl text-white">Delete Laboratory</h2>
                <p className="text-white/80 text-sm">This action cannot be undone</p>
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

        {/* Content */}
        <div className="p-6">
          <p className="text-slate-700 mb-4">
            Are you sure you want to delete this laboratory partner:
          </p>
          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <p className="text-slate-900"><strong>Laboratory:</strong> {labName}</p>
            <p className="text-slate-600"><strong>Specialization:</strong> {specialization}</p>
          </div>
          <p className="text-sm text-slate-500">
            This will permanently remove this laboratory from your partners list. All associated lab work records will remain but the laboratory reference will be removed.
          </p>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-6 flex gap-3">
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
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Delete
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
