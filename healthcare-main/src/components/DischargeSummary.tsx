import { motion } from 'motion/react';
import { 
  FileText, 
  Download, 
  Printer, 
  X, 
  Calendar,
  User,
  Stethoscope,
  Pill,
  ClipboardList,
  Heart,
  CheckCircle
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import jsPDF from 'jspdf';

interface DischargeSummaryProps {
  isOpen: boolean;
  onClose: () => void;
  patient: {
    patientId: string;
    name: string;
    age: number;
    gender: string;
    admissionDate: string;
    roomNumber: string;
    bedNumber: string;
    ward: string;
    doctorInCharge: string;
  };
  summary: {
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

export function DischargeSummary({ isOpen, onClose, patient, summary }: DischargeSummaryProps) {
  
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    let yPos = 20;
    const lineHeight = 7;

    // Helper function to add text with word wrap
    const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 10) => {
      doc.setFontSize(fontSize);
      const lines = doc.splitTextToSize(text, maxWidth);
      doc.text(lines, x, y);
      return lines.length * lineHeight;
    };

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('MediCare Pro Hospital', pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('123 Healthcare Avenue, Medical District, City - 500001', pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 5;
    doc.text('Phone: +91 40 1234 5678 | Email: info@medicarepro.com', pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 10;
    doc.setDrawColor(0, 0, 0);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    
    yPos += 10;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('DISCHARGE SUMMARY', pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Discharge Date: ${summary.dischargeDate} at ${summary.dischargeTime}`, pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 12;
    
    // Patient Information
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Patient Information', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    const patientInfo = [
      [`Patient ID: ${patient.patientId}`, `Patient Name: ${patient.name}`],
      [`Age / Gender: ${patient.age} Years / ${patient.gender}`, `Admission Date: ${patient.admissionDate}`],
      [`Ward / Room / Bed: ${patient.ward} / ${patient.roomNumber} / ${patient.bedNumber}`, `Discharge Date: ${summary.dischargeDate}`],
      [`Consultant: ${patient.doctorInCharge}`, '']
    ];
    
    patientInfo.forEach(([left, right]) => {
      doc.text(left, margin, yPos);
      if (right) {
        doc.text(right, pageWidth / 2 + 5, yPos);
      }
      yPos += 6;
    });
    
    yPos += 6;
    
    // Final Diagnosis
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Final Diagnosis', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    yPos += addWrappedText(summary.finalDiagnosis, margin, yPos, pageWidth - 2 * margin);
    yPos += 6;
    
    // Treatment Given
    if (yPos > pageHeight - 50) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Treatment Given', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    yPos += addWrappedText(summary.treatmentGiven, margin, yPos, pageWidth - 2 * margin);
    yPos += 6;
    
    // Medications on Discharge
    if (yPos > pageHeight - 50) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Medications on Discharge', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    yPos += addWrappedText(summary.medicationsOnDischarge, margin, yPos, pageWidth - 2 * margin);
    yPos += 6;
    
    // Follow-up Instructions
    if (yPos > pageHeight - 50) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Follow-up Instructions', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    yPos += addWrappedText(summary.followUpInstructions, margin, yPos, pageWidth - 2 * margin);
    yPos += 6;
    
    // Dietary Advice
    if (yPos > pageHeight - 50) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Dietary Advice', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    yPos += addWrappedText(summary.dietaryAdvice, margin, yPos, pageWidth - 2 * margin);
    yPos += 6;
    
    // Next Visit
    if (yPos > pageHeight - 40) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Next Visit', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Scheduled for: ${summary.nextVisitDate}`, margin, yPos);
    yPos += 5;
    doc.text('Please bring this discharge summary and all previous medical records during your next visit.', margin, yPos);
    yPos += 10;
    
    // Billing Information
    if (yPos > pageHeight - 30) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Billing Summary', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Hospital Bill: ${formatCurrency(summary.totalBill)}`, margin, yPos);
    yPos += 5;
    doc.setFontSize(8);
    doc.text('* This is an estimated bill. Final invoice will be provided by the billing department.', margin, yPos);
    yPos += 15;
    
    // Doctor Signature
    if (yPos > pageHeight - 30) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(10);
    doc.text('Discharged by:', margin, yPos);
    yPos += 5;
    doc.setFont('helvetica', 'bold');
    doc.text(summary.dischargedBy, margin, yPos);
    yPos += 5;
    doc.setFont('helvetica', 'normal');
    doc.text('Consultant Physician', margin, yPos);
    
    doc.text('_____________________', pageWidth - margin - 50, yPos - 10);
    doc.setFontSize(8);
    doc.text("Doctor's Signature", pageWidth - margin - 50, yPos);
    doc.text(`Date: ${summary.dischargeDate}`, pageWidth - margin - 50, yPos + 5);
    
    // Footer
    yPos = pageHeight - 20;
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.text('This is a computer-generated discharge summary from MediCare Pro Hospital Management System', pageWidth / 2, yPos, { align: 'center' });
    yPos += 4;
    doc.text('For any queries, please contact the hospital administration at +91 40 1234 5678', pageWidth / 2, yPos, { align: 'center' });
    
    // Save the PDF
    doc.save(`Discharge_Summary_${patient.patientId}_${patient.name.replace(/\s+/g, '_')}.pdf`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <FileText size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Discharge Summary</h2>
                <p className="text-blue-100 text-sm">Official medical discharge document</p>
              </div>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all"
              >
                <Printer size={18} />
                <span>Print</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all"
              >
                <Download size={18} />
                <span>PDF</span>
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
        </div>

        {/* Content */}
        <div className="p-8 max-h-[calc(90vh-160px)] overflow-y-auto">
          {/* Hospital Header */}
          <div className="text-center mb-8 pb-6 border-b-2 border-slate-200">
            <h1 className="text-3xl text-slate-900 mb-2">MediCare Pro Hospital</h1>
            <p className="text-slate-600">123 Healthcare Avenue, Medical District, City - 500001</p>
            <p className="text-slate-600">Phone: +91 40 1234 5678 | Email: info@medicarepro.com</p>
          </div>

          {/* Document Title */}
          <div className="text-center mb-8">
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full mb-2">
              DISCHARGE SUMMARY
            </div>
            <p className="text-slate-600 text-sm">Discharge Date: {summary.dischargeDate} at {summary.dischargeTime}</p>
          </div>

          {/* Patient Information */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <User size={20} className="text-blue-600" />
              Patient Information
            </h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 bg-slate-50 rounded-xl p-6">
              <div className="flex">
                <span className="text-slate-600 w-40">Patient ID:</span>
                <span className="text-slate-900 font-medium">{patient.patientId}</span>
              </div>
              <div className="flex">
                <span className="text-slate-600 w-40">Patient Name:</span>
                <span className="text-slate-900 font-medium">{patient.name}</span>
              </div>
              <div className="flex">
                <span className="text-slate-600 w-40">Age / Gender:</span>
                <span className="text-slate-900 font-medium">{patient.age} Years / {patient.gender}</span>
              </div>
              <div className="flex">
                <span className="text-slate-600 w-40">Admission Date:</span>
                <span className="text-slate-900 font-medium">{patient.admissionDate}</span>
              </div>
              <div className="flex">
                <span className="text-slate-600 w-40">Ward / Room / Bed:</span>
                <span className="text-slate-900 font-medium">{patient.ward} / {patient.roomNumber} / {patient.bedNumber}</span>
              </div>
              <div className="flex">
                <span className="text-slate-600 w-40">Discharge Date:</span>
                <span className="text-slate-900 font-medium">{summary.dischargeDate}</span>
              </div>
              <div className="flex col-span-2">
                <span className="text-slate-600 w-40">Consultant:</span>
                <span className="text-slate-900 font-medium">{patient.doctorInCharge}</span>
              </div>
            </div>
          </div>

          {/* Final Diagnosis */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <Stethoscope size={20} className="text-green-600" />
              Final Diagnosis
            </h3>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200/50">
              <p className="text-slate-900 leading-relaxed">{summary.finalDiagnosis}</p>
            </div>
          </div>

          {/* Treatment Given */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <Heart size={20} className="text-red-600" />
              Treatment Given
            </h3>
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-200/50">
              <p className="text-slate-900 leading-relaxed whitespace-pre-line">{summary.treatmentGiven}</p>
            </div>
          </div>

          {/* Medications on Discharge */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <Pill size={20} className="text-purple-600" />
              Medications on Discharge
            </h3>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200/50">
              <p className="text-slate-900 leading-relaxed whitespace-pre-line">{summary.medicationsOnDischarge}</p>
            </div>
          </div>

          {/* Follow-up Instructions */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <ClipboardList size={20} className="text-orange-600" />
              Follow-up Instructions
            </h3>
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-200/50">
              <p className="text-slate-900 leading-relaxed whitespace-pre-line">{summary.followUpInstructions}</p>
            </div>
          </div>

          {/* Dietary Advice */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <CheckCircle size={20} className="text-teal-600" />
              Dietary Advice
            </h3>
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200/50">
              <p className="text-slate-900 leading-relaxed whitespace-pre-line">{summary.dietaryAdvice}</p>
            </div>
          </div>

          {/* Next Visit */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              <Calendar size={20} className="text-blue-600" />
              Next Visit
            </h3>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200/50">
              <p className="text-slate-900">
                <span className="font-medium">Scheduled for:</span> {summary.nextVisitDate}
              </p>
              <p className="text-slate-600 text-sm mt-2">
                Please bring this discharge summary and all previous medical records during your next visit.
              </p>
            </div>
          </div>

          {/* Billing Information */}
          <div className="mb-8">
            <h3 className="text-xl text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
              Billing Summary
            </h3>
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-lg text-slate-700">Total Hospital Bill:</span>
                <span className="text-2xl text-slate-900 font-bold">{formatCurrency(summary.totalBill)}</span>
              </div>
              <p className="text-sm text-slate-600 mt-3">
                * This is an estimated bill. Final invoice will be provided by the billing department.
              </p>
            </div>
          </div>

          {/* Doctor Signature */}
          <div className="mt-12 pt-8 border-t-2 border-slate-200">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-slate-600 text-sm mb-1">Discharged by:</p>
                <p className="text-lg text-slate-900 font-medium">{summary.dischargedBy}</p>
                <p className="text-slate-600 text-sm mt-1">Consultant Physician</p>
              </div>
              <div className="text-right">
                <div className="w-48 border-b-2 border-slate-300 mb-2 pb-8"></div>
                <p className="text-slate-600 text-sm">Doctor's Signature</p>
                <p className="text-slate-600 text-xs mt-1">Date: {summary.dischargeDate}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-500">
              This is a computer-generated discharge summary from MediCare Pro Hospital Management System
            </p>
            <p className="text-xs text-slate-500 mt-1">
              For any queries, please contact the hospital administration at +91 40 1234 5678
            </p>
          </div>
        </div>

        {/* Action Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-6 border-t border-slate-200">
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition-all"
            >
              Close
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadPDF}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                <Download size={20} />
                Download PDF
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}