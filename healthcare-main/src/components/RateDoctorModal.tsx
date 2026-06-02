import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Send, Heart, ThumbsUp, Award } from 'lucide-react';

interface RateDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorName: string;
  appointmentDate: string;
  onSubmitRating: (rating: number, feedback: string, categories: RatingCategories) => void;
}

interface RatingCategories {
  professionalism: number;
  communication: number;
  treatment: number;
  waiting: number;
}

export function RateDoctorModal({ isOpen, onClose, doctorName, appointmentDate, onSubmitRating }: RateDoctorModalProps) {
  const [overallRating, setOverallRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [categories, setCategories] = useState<RatingCategories>({
    professionalism: 0,
    communication: 0,
    treatment: 0,
    waiting: 0
  });

  const handleSubmit = () => {
    if (overallRating === 0) {
      alert('Please provide a rating');
      return;
    }
    onSubmitRating(overallRating, feedback, categories);
    onClose();
    // Reset form
    setOverallRating(0);
    setFeedback('');
    setCategories({
      professionalism: 0,
      communication: 0,
      treatment: 0,
      waiting: 0
    });
  };

  const ratingLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

  const categoryLabels = {
    professionalism: { label: 'Professionalism', icon: Award },
    communication: { label: 'Communication', icon: ThumbsUp },
    treatment: { label: 'Treatment Quality', icon: Heart },
    waiting: { label: 'Wait Time', icon: Star }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-cyan-500 p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
                    >
                      <Star size={28} className="text-white" />
                    </motion.div>
                    <div>
                      <h2 className="text-2xl text-white">Rate Your Experience</h2>
                      <p className="text-blue-100 text-sm">Help us improve our service</p>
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

              {/* Content */}
              <div className="p-6">
                {/* Doctor Info */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 mb-6 border border-blue-200/50">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xl">
                      {doctorName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-lg text-slate-900">{doctorName}</h3>
                      <p className="text-sm text-slate-600">Appointment: {appointmentDate}</p>
                    </div>
                  </div>
                </div>

                {/* Overall Rating */}
                <div className="mb-6">
                  <label className="block text-slate-900 mb-3">Overall Rating *</label>
                  <div className="flex items-center gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setOverallRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none"
                      >
                        <Star
                          size={40}
                          className={`transition-all ${
                            star <= (hoverRating || overallRating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </motion.button>
                    ))}
                  </div>
                  {(hoverRating || overallRating) > 0 && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-slate-600 text-sm"
                    >
                      {ratingLabels[(hoverRating || overallRating) - 1]}
                    </motion.p>
                  )}
                </div>

                {/* Category Ratings */}
                <div className="mb-6">
                  <label className="block text-slate-900 mb-3">Detailed Ratings</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(Object.keys(categoryLabels) as Array<keyof RatingCategories>).map((key) => {
                      const { label, icon: Icon } = categoryLabels[key];
                      return (
                        <div key={key} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Icon size={16} className="text-blue-500" />
                            <span className="text-sm text-slate-700">{label}</span>
                          </div>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <motion.button
                                key={star}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setCategories({ ...categories, [key]: star })}
                                className="focus:outline-none"
                              >
                                <Star
                                  size={20}
                                  className={`transition-all ${
                                    star <= categories[key]
                                      ? 'fill-blue-400 text-blue-400'
                                      : 'text-slate-300'
                                  }`}
                                />
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Feedback */}
                <div className="mb-6">
                  <label className="block text-slate-900 mb-3">Your Feedback (Optional)</label>
                  <div className="relative">
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Share your experience with us..."
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    />
                    <div className="absolute bottom-3 right-3 text-xs text-slate-400">
                      {feedback.length}/500
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Send size={20} />
                  <span>Submit Rating</span>
                </motion.button>

                <p className="text-xs text-slate-500 text-center mt-4">
                  Your feedback helps us maintain quality healthcare services
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
