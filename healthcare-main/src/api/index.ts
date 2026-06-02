// =========================================================
// MediCare Pro — Domain API Modules
// All modules use the existing api service from services/api.ts
// =========================================================
import { api } from '../services/api';

// ─── Shared page response type ───────────────────────────
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

// ─── Common params ───────────────────────────────────────
export interface PageParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'ASC' | 'DESC';
  search?: string;
}

// =========================================================
// AUTH API
// =========================================================
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/api/v1/auth/login', { email, password }),

  refresh: (refreshToken: string) =>
    api.post('/api/v1/auth/refresh', null, {
      'X-Refresh-Token': refreshToken,
    }),

  logout: () =>
    api.post('/api/v1/auth/logout'),
};

// =========================================================
// DOCTOR API
// =========================================================
export interface Doctor {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  profileImageUrl?: string;
  specialization: string;
  qualification: string;
  experienceYears: number;
  consultationFee: number;
  availabilitySchedule?: string;
  bio?: string;
  department?: string;
  registrationNumber?: string;
  status: string;
  branchId?: number;
  branchName?: string;
  createdAt: string;
}

export const doctorApi = {
  getAll: (params: PageParams & { search?: string } = {}) => {
    const q = new URLSearchParams({
      page:    String(params.page    ?? 0),
      size:    String(params.size    ?? 20),
      sortBy:  params.sortBy  ?? 'createdAt',
      sortDir: params.sortDir ?? 'DESC',
      search:  params.search  ?? '',
    });
    return api.get<PageResponse<Doctor>>(`/api/v1/doctors?${q}`);
  },

  getActive: () =>
    api.get<Doctor[]>('/api/v1/doctors/active'),

  getById: (id: number) =>
    api.get<Doctor>(`/api/v1/doctors/${id}`),

  create: (data: Partial<Doctor> & { password?: string }) =>
    api.post<Doctor>('/api/v1/doctors', data),

  update: (id: number, data: Partial<Doctor>) =>
    api.put<Doctor>(`/api/v1/doctors/${id}`, data),

  delete: (id: number) =>
    api.delete(`/api/v1/doctors/${id}`),

  getCount: () =>
    api.get<number>('/api/v1/doctors/count'),
};

// =========================================================
// PATIENT API
// =========================================================
export interface Patient {
  id: number;
  patientCode: string;
  firstName: string;
  lastName: string;
  fullName: string;
  dateOfBirth?: string;
  age?: number;
  gender?: string;
  bloodGroup?: string;
  email?: string;
  phone: string;
  alternatePhone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
  idProofType?: string;
  idProofNumber?: string;
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  insuranceExpiryDate?: string;
  profileImageUrl?: string;
  medicalHistory?: string;
  allergies?: string;
  currentMedications?: string;
  registrationDate?: string;
  status: string;
  branchId?: number;
  branchName?: string;
  createdAt: string;
}

export const patientApi = {
  getAll: (params: PageParams = {}) => {
    const q = new URLSearchParams({
      page:    String(params.page    ?? 0),
      size:    String(params.size    ?? 20),
      sortBy:  params.sortBy  ?? 'createdAt',
      sortDir: params.sortDir ?? 'DESC',
    });
    return api.get<PageResponse<Patient>>(`/api/v1/patients?${q}`);
  },

  search: (query: string, params: PageParams = {}) => {
    const q = new URLSearchParams({
      query,
      page: String(params.page ?? 0),
      size: String(params.size ?? 20),
    });
    return api.get<PageResponse<Patient>>(`/api/v1/patients/search?${q}`);
  },

  getById: (id: number) =>
    api.get<Patient>(`/api/v1/patients/${id}`),

  getByCode: (code: string) =>
    api.get<Patient>(`/api/v1/patients/code/${code}`),

  getRecent: (limit = 10) =>
    api.get<Patient[]>(`/api/v1/patients/recent?limit=${limit}`),

  getByBloodGroup: (bg: string) =>
    api.get<Patient[]>(`/api/v1/patients/blood-group/${bg}`),

  getCount: () =>
    api.get<number>('/api/v1/patients/count'),

  generateCode: () =>
    api.get<string>('/api/v1/patients/generate-code'),

  create: (data: Partial<Patient>) =>
    api.post<Patient>('/api/v1/patients', data),

  update: (id: number, data: Partial<Patient>) =>
    api.put<Patient>(`/api/v1/patients/${id}`, data),

  delete: (id: number) =>
    api.delete(`/api/v1/patients/${id}`),

  activate: (id: number) =>
    api.patch(`/api/v1/patients/${id}/activate`),

  deactivate: (id: number) =>
    api.patch(`/api/v1/patients/${id}/deactivate`),
};

// =========================================================
// APPOINTMENT API
// =========================================================
export interface Appointment {
  id: number;
  appointmentCode: string;
  patient: { id: number; firstName: string; lastName: string; phone: string; patientCode: string };
  doctor:  { id: number; firstName: string; lastName: string; };
  branch?: { id: number; name: string };
  appointmentDate: string;
  startTime: string;
  endTime?: string;
  appointmentType?: string;
  appointmentStatus: string;
  reason?: string;
  symptoms?: string;
  diagnosis?: string;
  notes?: string;
  consultationFee?: number;
  paymentStatus?: string;
  paymentMethod?: string;
  cancelledReason?: string;
  createdAt: string;
}

export const appointmentApi = {
  getAll: (params: PageParams & {
    status?: string;
    from?: string;
    to?: string;
    doctorId?: number;
  } = {}) => {
    const q = new URLSearchParams({
      page:    String(params.page    ?? 0),
      size:    String(params.size    ?? 20),
      sortBy:  params.sortBy  ?? 'appointmentDate',
      sortDir: params.sortDir ?? 'DESC',
    });
    if (params.status)   q.set('status',   params.status);
    if (params.from)     q.set('from',     params.from);
    if (params.to)       q.set('to',       params.to);
    if (params.doctorId) q.set('doctorId', String(params.doctorId));
    return api.get<PageResponse<Appointment>>(`/api/v1/appointments?${q}`);
  },

  getToday: () =>
    api.get<Appointment[]>('/api/v1/appointments/today'),

  getUpcoming: (limit = 10) =>
    api.get<Appointment[]>(`/api/v1/appointments/upcoming?limit=${limit}`),

  getById: (id: number) =>
    api.get<Appointment>(`/api/v1/appointments/${id}`),

  getByPatient: (patientId: number, params: { page?: number; size?: number; sortBy?: string; sortDir?: 'ASC'|'DESC' } = {}) => {
    const q = new URLSearchParams({
      page: String(params.page ?? 0),
      size: String(params.size ?? 20),
      sortBy: params.sortBy ?? 'appointmentDate',
      sortDir: params.sortDir ?? 'DESC',
    });
    return api.get<PageResponse<Appointment>>(`/api/v1/appointments/patient/${patientId}?${q}`);
  },

  getByDoctor: (doctorId: number, params: { page?: number; size?: number; sortBy?: string; sortDir?: 'ASC'|'DESC' } = {}) => {
    const q = new URLSearchParams({
      page: String(params.page ?? 0),
      size: String(params.size ?? 20),
      sortBy: params.sortBy ?? 'appointmentDate',
      sortDir: params.sortDir ?? 'DESC',
    });
    return api.get<PageResponse<Appointment>>(`/api/v1/appointments/doctor/${doctorId}?${q}`);
  },

  create: (data: {
    patient: { id: number };
    doctor:  { id: number };
    branch?: { id: number };
    appointmentDate: string;
    startTime: string;
    endTime?: string;
    appointmentType?: string;
    reason?: string;
    notes?: string;
    consultationFee?: number;
  }) => api.post<Appointment>('/api/v1/appointments', data),

  update: (id: number, data: Partial<Appointment>) =>
    api.put<Appointment>(`/api/v1/appointments/${id}`, data),

  updateStatus: (id: number, status: string, cancelReason?: string) =>
    api.patch<Appointment>(`/api/v1/appointments/${id}/status`, {
      status, cancelReason,
    }),

  delete: (id: number) =>
    api.delete(`/api/v1/appointments/${id}`),
};

// =========================================================
// BRANCH API
// =========================================================
export interface Branch {
  id: number;
  branchCode: string;
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  isMainBranch?: boolean;
  openingTime?: string;
  closingTime?: string;
  workingDays?: string;
  status: string;
  createdAt: string;
}

export const branchApi = {
  getAll: (params: PageParams = {}) => {
    const q = new URLSearchParams({
      page:   String(params.page   ?? 0),
      size:   String(params.size   ?? 20),
      search: params.search ?? '',
    });
    return api.get<PageResponse<Branch>>(`/api/v1/branches?${q}`);
  },

  getActive: () =>
    api.get<Branch[]>('/api/v1/branches/active'),

  getById: (id: number) =>
    api.get<Branch>(`/api/v1/branches/${id}`),

  create: (data: Partial<Branch>) =>
    api.post<Branch>('/api/v1/branches', data),

  update: (id: number, data: Partial<Branch>) =>
    api.put<Branch>(`/api/v1/branches/${id}`, data),

  delete: (id: number) =>
    api.delete(`/api/v1/branches/${id}`),
};

// =========================================================
// DASHBOARD API
// =========================================================
export interface DashboardStats {
  totalPatients: number;
  totalDoctors: number;
  totalBranches: number;
  todayAppointments: number;
  scheduledAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  recentAppointments: Appointment[];
}

export const dashboardApi = {
  getStats: () =>
    api.get<DashboardStats>('/api/v1/dashboard/stats'),
};

// =========================================================
// PHARMACY API
// =========================================================
export interface PharmacyItem {
  id: number; name: string; genericName?: string; category?: string;
  manufacturer?: string; unit?: string; unitPrice: number; sellingPrice: number;
  stockQuantity: number; reorderLevel: number; expiryDate?: string;
  batchNumber?: string; location?: string; status: string; createdAt: string;
}
export const pharmacyApi = {
  getAll: (params: PageParams = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), search: params.search??'' }); return api.get<PageResponse<PharmacyItem>>(`/api/v1/pharmacy?${q}`); },
  getLowStock: () => api.get<PharmacyItem[]>('/api/v1/pharmacy/low-stock'),
  getById: (id: number) => api.get<PharmacyItem>(`/api/v1/pharmacy/${id}`),
  create: (data: Partial<PharmacyItem>) => api.post<PharmacyItem>('/api/v1/pharmacy', data),
  update: (id: number, data: Partial<PharmacyItem>) => api.put<PharmacyItem>(`/api/v1/pharmacy/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/pharmacy/${id}`),
};

// =========================================================
// BILLING / INVOICES API
// =========================================================
export interface InvoiceItem { id?: number; pharmacyItemId?: number; description: string; quantity: number; unitPrice: number; amount: number; }
export interface Invoice {
  id: number; invoiceNumber: string; patientName?: string; patientId?: number;
  subtotal: number; tax: number; discount: number; total: number; paid: number; balance: number;
  paymentMethod?: string; status: string; dueDate?: string; notes?: string;
  items?: InvoiceItem[]; createdAt: string;
}
export const billingApi = {
  getAll: (params: { search?: string; status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), search: params.search??'', status: params.status??'' }); return api.get<PageResponse<Invoice>>(`/api/v1/invoices?${q}`); },
  getById: (id: number) => api.get<Invoice>(`/api/v1/invoices/${id}`),
  create: (data: Partial<Invoice>) => api.post<Invoice>('/api/v1/invoices', data),
  update: (id: number, data: Partial<Invoice>) => api.put<Invoice>(`/api/v1/invoices/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/invoices/${id}`),
};

// =========================================================
// PAYMENTS API
// =========================================================
export interface Payment {
  id: number;
  invoiceId: number;
  amount: number;
  method?: string;
  transactionId?: string;
  status: string;
  notes?: string;
  processedAt?: string;
}

export const paymentApi = {
  getAll: (params: { page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20) }); return api.get<PageResponse<Payment>>(`/api/v1/payments?${q}`); },
  getByInvoice: (invoiceId: number) => api.get<Payment[]>(`/api/v1/payments/invoice/${invoiceId}`),
  create: (data: { invoiceId: number; amount: number; method?: string; transactionId?: string; notes?: string; status?: string }) => api.post<Payment>('/api/v1/payments', data),
  updateStatus: (id: number, status: string) => api.patch<Payment>(`/api/v1/payments/${id}/status?status=${encodeURIComponent(status)}`),
};

// =========================================================
// BED MANAGEMENT API
// =========================================================
export interface Bed {
  id: number; bedNumber: string; ward: string; floor?: number; type: string;
  status: string; patientId?: number; patientName?: string; admissionDate?: string;
  charges?: number; notes?: string; branchId?: number; createdAt: string;
}
export const bedApi = {
  getAll: (params: { ward?: string; status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??50), ward: params.ward??'', status: params.status??'' }); return api.get<PageResponse<Bed>>(`/api/v1/beds?${q}`); },
  getStats: () => api.get<{ available: number; total: number }>('/api/v1/beds/stats'),
  getById: (id: number) => api.get<Bed>(`/api/v1/beds/${id}`),
  create: (data: Partial<Bed>) => api.post<Bed>('/api/v1/beds', data),
  update: (id: number, data: Partial<Bed>) => api.put<Bed>(`/api/v1/beds/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/beds/${id}`),
};

// =========================================================
// STOCK MANAGEMENT API
// =========================================================
export interface StockItem {
  id: number; name: string; category?: string; supplier?: string; unit?: string;
  unitPrice?: number; quantity: number; reorderLevel: number; expiryDate?: string;
  location?: string; status: string; createdAt: string;
}
export const stockApi = {
  getAll: (params: PageParams = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), search: params.search??'' }); return api.get<PageResponse<StockItem>>(`/api/v1/stock?${q}`); },
  getLow: () => api.get<StockItem[]>('/api/v1/stock/low'),
  create: (data: Partial<StockItem>) => api.post<StockItem>('/api/v1/stock', data),
  update: (id: number, data: Partial<StockItem>) => api.put<StockItem>(`/api/v1/stock/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/stock/${id}`),
};

// =========================================================
// DOCTOR SALARY API
// =========================================================
export interface DoctorSalary {
  id: number; doctorId?: number; doctorName?: string; specialization?: string;
  month: number; year: number; baseSalary: number; bonus: number; deductions: number;
  netSalary: number; consultations?: number; status: string; paidAt?: string; createdAt: string;
}
export const salaryApi = {
  getAll: (params: { year?: number; month?: number; status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'' }); if (params.year) q.set('year', String(params.year)); if (params.month) q.set('month', String(params.month)); return api.get<PageResponse<DoctorSalary>>(`/api/v1/salaries?${q}`); },
  create: (data: Partial<DoctorSalary>) => api.post<DoctorSalary>('/api/v1/salaries', data),
  update: (id: number, data: Partial<DoctorSalary>) => api.put<DoctorSalary>(`/api/v1/salaries/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/salaries/${id}`),
};

// =========================================================
// CONSULTANT FEE API
// =========================================================
export interface ConsultantFee {
  id: number; doctorId?: number; doctorName?: string; specialization?: string;
  feeType?: string; amount: number; durationMin?: number; validFrom?: string; validTo?: string;
  status: string; createdAt: string;
}
export const consultantFeeApi = {
  getAll: (params: PageParams = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), search: params.search??'' }); return api.get<PageResponse<ConsultantFee>>(`/api/v1/consultant-fees?${q}`); },
  create: (data: Partial<ConsultantFee>) => api.post<ConsultantFee>('/api/v1/consultant-fees', data),
  update: (id: number, data: Partial<ConsultantFee>) => api.put<ConsultantFee>(`/api/v1/consultant-fees/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/consultant-fees/${id}`),
};

// =========================================================
// BLOOD BANK API
// =========================================================
export interface BloodStock { id: number; tenantId: number; bloodGroup: string; units: number; reorderLevel: number; status: string; }
export interface BloodDonor { id: number; name: string; bloodGroup?: string; phone?: string; email?: string; age?: number; gender?: string; lastDonated?: string; nextEligible?: string; totalDonations?: number; status: string; createdAt: string; }
export interface BloodRequest { id: number; patientName: string; bloodGroup?: string; unitsNeeded?: number; priority?: string; requestedBy?: string; purpose?: string; status: string; createdAt: string; }
export const bloodBankApi = {
  getStocks: () => api.get<BloodStock[]>('/api/v1/blood-bank/stocks'),
  updateStock: (bloodGroup: string, units: number) => api.put(`/api/v1/blood-bank/stocks/${bloodGroup}`, { units }),
  getDonors: (params: PageParams = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), search: params.search??'' }); return api.get<PageResponse<BloodDonor>>(`/api/v1/blood-bank/donors?${q}`); },
  createDonor: (data: Partial<BloodDonor>) => api.post<BloodDonor>('/api/v1/blood-bank/donors', data),
  updateDonor: (id: number, data: Partial<BloodDonor>) => api.put<BloodDonor>(`/api/v1/blood-bank/donors/${id}`, data),
  deleteDonor: (id: number) => api.delete(`/api/v1/blood-bank/donors/${id}`),
  getRequests: (params: { status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'' }); return api.get<PageResponse<BloodRequest>>(`/api/v1/blood-bank/requests?${q}`); },
  createRequest: (data: Partial<BloodRequest>) => api.post<BloodRequest>('/api/v1/blood-bank/requests', data),
  updateRequest: (id: number, data: Partial<BloodRequest>) => api.put<BloodRequest>(`/api/v1/blood-bank/requests/${id}`, data),
  deleteRequest: (id: number) => api.delete(`/api/v1/blood-bank/requests/${id}`),
};

// =========================================================
// OPERATION THEATER API
// =========================================================
export interface OperationTheater { id: number; name: string; type?: string; status: string; capacity?: number; }
export interface Surgery { id: number; patientName?: string; surgeonName?: string; theaterId?: number; surgeryType?: string; scheduledDate?: string; durationMin?: number; anesthesiaType?: string; status: string; notes?: string; createdAt: string; }
export const otApi = {
  getTheaters: () => api.get<OperationTheater[]>('/api/v1/operation-theater/theaters'),
  createTheater: (data: Partial<OperationTheater>) => api.post<OperationTheater>('/api/v1/operation-theater/theaters', data),
  getSurgeries: (params: { status?: string; search?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'', search: params.search??'' }); return api.get<PageResponse<Surgery>>(`/api/v1/operation-theater/surgeries?${q}`); },
  createSurgery: (data: Partial<Surgery>) => api.post<Surgery>('/api/v1/operation-theater/surgeries', data),
  updateSurgery: (id: number, data: Partial<Surgery>) => api.put<Surgery>(`/api/v1/operation-theater/surgeries/${id}`, data),
  deleteSurgery: (id: number) => api.delete(`/api/v1/operation-theater/surgeries/${id}`),
};

// =========================================================
// RADIOLOGY API
// =========================================================
export interface RadiologyTest { id: number; patientName?: string; doctorName?: string; testType?: string; bodyPart?: string; priority?: string; scheduledAt?: string; findings?: string; radiologist?: string; status: string; fee?: number; reportUrl?: string; createdAt: string; }
export const radiologyApi = {
  getAll: (params: { status?: string; search?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'', search: params.search??'' }); return api.get<PageResponse<RadiologyTest>>(`/api/v1/radiology?${q}`); },
  create: (data: Partial<RadiologyTest>) => api.post<RadiologyTest>('/api/v1/radiology', data),
  update: (id: number, data: Partial<RadiologyTest>) => api.put<RadiologyTest>(`/api/v1/radiology/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/radiology/${id}`),
};

// =========================================================
// AMBULANCE API
// =========================================================
export interface AmbulanceVehicle { id: number; vehicleNumber: string; type: string; model?: string; driverName?: string; driverPhone?: string; equipment?: string; status: string; lastService?: string; createdAt: string; }
export interface AmbulanceRequest { id: number; patientName: string; contactPhone?: string; pickupLocation?: string; destination?: string; vehicleId?: number; vehicleNumber?: string; emergencyType?: string; priority?: string; distanceKm?: number; fare?: number; status: string; createdAt: string; }
export const ambulanceApi = {
  getVehicles: (params: { status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'' }); return api.get<PageResponse<AmbulanceVehicle>>(`/api/v1/ambulance/vehicles?${q}`); },
  getAvailable: () => api.get<AmbulanceVehicle[]>('/api/v1/ambulance/vehicles/available'),
  createVehicle: (data: Partial<AmbulanceVehicle>) => api.post<AmbulanceVehicle>('/api/v1/ambulance/vehicles', data),
  updateVehicle: (id: number, data: Partial<AmbulanceVehicle>) => api.put<AmbulanceVehicle>(`/api/v1/ambulance/vehicles/${id}`, data),
  deleteVehicle: (id: number) => api.delete(`/api/v1/ambulance/vehicles/${id}`),
  getRequests: (params: { status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'' }); return api.get<PageResponse<AmbulanceRequest>>(`/api/v1/ambulance/requests?${q}`); },
  createRequest: (data: Partial<AmbulanceRequest>) => api.post<AmbulanceRequest>('/api/v1/ambulance/requests', data),
  updateRequest: (id: number, data: Partial<AmbulanceRequest>) => api.put<AmbulanceRequest>(`/api/v1/ambulance/requests/${id}`, data),
  deleteRequest: (id: number) => api.delete(`/api/v1/ambulance/requests/${id}`),
};

// =========================================================
// CAMPAIGN API
// =========================================================
export interface Campaign { id: number; name: string; category?: string; description?: string; startDate?: string; endDate?: string; target?: number; enrolled?: number; budget?: number; spent?: number; status: string; createdAt: string; }
export const campaignApi = {
  getAll: (params: { search?: string; status?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), search: params.search??'', status: params.status??'' }); return api.get<PageResponse<Campaign>>(`/api/v1/campaigns?${q}`); },
  create: (data: Partial<Campaign>) => api.post<Campaign>('/api/v1/campaigns', data),
  update: (id: number, data: Partial<Campaign>) => api.put<Campaign>(`/api/v1/campaigns/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/campaigns/${id}`),
};

// =========================================================
// LAB TEST API
// =========================================================
export interface LabTest { id: number; patientName?: string; doctorName?: string; testName: string; testCode?: string; category?: string; result?: string; normalRange?: string; unit?: string; fee?: number; status: string; collectedAt?: string; reportedAt?: string; createdAt: string; }
export const labApi = {
  getAll: (params: { status?: string; search?: string; page?: number; size?: number } = {}) => { const q = new URLSearchParams({ page: String(params.page??0), size: String(params.size??20), status: params.status??'', search: params.search??'' }); return api.get<PageResponse<LabTest>>(`/api/v1/lab-tests?${q}`); },
  create: (data: Partial<LabTest>) => api.post<LabTest>('/api/v1/lab-tests', data),
  update: (id: number, data: Partial<LabTest>) => api.put<LabTest>(`/api/v1/lab-tests/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/lab-tests/${id}`),
};
