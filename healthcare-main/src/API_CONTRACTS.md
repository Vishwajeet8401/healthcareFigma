# MediCare Pro - Complete API Contracts

**Version:** 1.0  
**Base URL (Dev):** `http://localhost:8080/api/v1`  
**Base URL (Prod):** `https://tools.infinitiosoftware.com/appointment/api/v1`  
**Authentication:** JWT Bearer Token  
**Date Format:** ISO 8601 (`yyyy-MM-dd'T'HH:mm:ss.SSS'Z'`)

---

## 🔐 Authentication & Authorization

### 1. POST /auth/login
**Description:** User login  
**Public:** Yes

**Request:**
```json
{
  "email": "admin@hospital.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh_token_here",
    "user": {
      "id": 1,
      "email": "admin@hospital.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "ADMIN",
      "hospitalId": 1,
      "branchId": 1,
      "permissions": ["USER_CREATE", "USER_READ", "USER_UPDATE"],
      "activeIndicator": "A"
    }
  },
  "message": "Login successful"
}
```

### 2. POST /auth/refresh-token
**Description:** Refresh access token

**Request:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

### 3. POST /auth/logout
**Description:** User logout  
**Auth Required:** Yes

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### 4. POST /auth/forgot-password
**Description:** Request password reset

**Request:**
```json
{
  "email": "user@hospital.com"
}
```

### 5. POST /auth/reset-password
**Description:** Reset password with token

**Request:**
```json
{
  "token": "reset_token",
  "newPassword": "newPassword123"
}
```

---

## 🏥 Module 1: Hospital Management

### 1. GET /hospitals
**Description:** Get all hospitals (Super Admin only)  
**Permissions:** `HOSPITAL_READ`

**Query Params:**
- `page` (default: 0)
- `size` (default: 20)
- `search` (optional)
- `activeIndicator` (optional: A, I, D)
- `sortBy` (default: id)
- `sortDirection` (default: ASC)

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "name": "City Hospital Group",
        "code": "CITY001",
        "licenseNumber": "LIC-2024-001",
        "email": "info@cityhospital.com",
        "phone": "+1234567890",
        "address": "123 Medical Street",
        "city": "New York",
        "state": "NY",
        "country": "USA",
        "zipCode": "10001",
        "website": "https://cityhospital.com",
        "logo": "https://logo-url.com/logo.png",
        "subscriptionPlan": "ENTERPRISE",
        "subscriptionStartDate": "2024-01-01T00:00:00.000Z",
        "subscriptionEndDate": "2025-01-01T00:00:00.000Z",
        "maxBranches": 10,
        "maxUsers": 500,
        "activeIndicator": "A",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z",
        "createdBy": 1,
        "updatedBy": 1
      }
    ],
    "totalElements": 100,
    "totalPages": 5,
    "currentPage": 0,
    "size": 20
  }
}
```

### 2. GET /hospitals/{id}
**Description:** Get hospital by ID

### 3. POST /hospitals
**Description:** Create new hospital  
**Permissions:** `HOSPITAL_CREATE`

**Request:**
```json
{
  "name": "City Hospital Group",
  "code": "CITY001",
  "licenseNumber": "LIC-2024-001",
  "email": "info@cityhospital.com",
  "phone": "+1234567890",
  "address": "123 Medical Street",
  "city": "New York",
  "state": "NY",
  "country": "USA",
  "zipCode": "10001",
  "website": "https://cityhospital.com",
  "logo": "https://logo-url.com/logo.png",
  "subscriptionPlan": "ENTERPRISE",
  "subscriptionStartDate": "2024-01-01",
  "subscriptionEndDate": "2025-01-01",
  "maxBranches": 10,
  "maxUsers": 500
}
```

### 4. PUT /hospitals/{id}
**Description:** Update hospital  
**Permissions:** `HOSPITAL_UPDATE`

### 5. DELETE /hospitals/{id}
**Description:** Soft delete hospital (sets activeIndicator to 'D')  
**Permissions:** `HOSPITAL_DELETE`

---

## 🏢 Module 2: Branch Management

### 1. GET /branches
**Description:** Get all branches for current hospital  
**Auto-filtered by:** `hospitalId` from JWT token

**Query Params:**
- `page`, `size`, `search`, `activeIndicator`, `sortBy`, `sortDirection`

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "name": "Main Branch",
        "code": "MB001",
        "email": "main@cityhospital.com",
        "phone": "+1234567890",
        "address": "123 Medical Street",
        "city": "New York",
        "state": "NY",
        "country": "USA",
        "zipCode": "10001",
        "isHeadquarters": true,
        "managerId": 5,
        "managerName": "Dr. Sarah Johnson",
        "capacity": 200,
        "departments": 15,
        "activeIndicator": "A",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "totalElements": 10,
    "totalPages": 1
  }
}
```

### 2. GET /branches/{id}
### 3. POST /branches
### 4. PUT /branches/{id}
### 5. DELETE /branches/{id}

---

## 👥 Module 3: User Management

### 1. GET /users
**Description:** Get all users  
**Auto-filtered by:** `hospitalId`

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "branchName": "Main Branch",
        "email": "john.doe@hospital.com",
        "username": "johndoe",
        "firstName": "John",
        "lastName": "Doe",
        "phone": "+1234567890",
        "role": "ADMIN",
        "permissions": ["USER_CREATE", "USER_READ"],
        "profileImage": "https://image-url.com/profile.jpg",
        "department": "Administration",
        "designation": "System Administrator",
        "employeeId": "EMP001",
        "dateOfJoining": "2024-01-01",
        "dateOfBirth": "1990-05-15",
        "gender": "MALE",
        "address": "123 Street",
        "city": "New York",
        "state": "NY",
        "country": "USA",
        "zipCode": "10001",
        "emergencyContact": "+9876543210",
        "activeIndicator": "A",
        "lastLogin": "2024-01-15T10:30:00.000Z",
        "isEmailVerified": true,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

### 2. GET /users/{id}
### 3. POST /users
**Request:**
```json
{
  "branchId": 1,
  "email": "john.doe@hospital.com",
  "username": "johndoe",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "DOCTOR",
  "permissions": ["PATIENT_READ", "APPOINTMENT_CREATE"],
  "department": "Cardiology",
  "designation": "Senior Cardiologist",
  "employeeId": "EMP001",
  "dateOfJoining": "2024-01-01",
  "dateOfBirth": "1990-05-15",
  "gender": "MALE",
  "address": "123 Street",
  "city": "New York",
  "state": "NY",
  "country": "USA",
  "zipCode": "10001",
  "emergencyContact": "+9876543210"
}
```

### 4. PUT /users/{id}
### 5. DELETE /users/{id}
### 6. PATCH /users/{id}/status
**Description:** Change user status (A/I/D)

**Request:**
```json
{
  "activeIndicator": "I"
}
```

### 7. GET /users/{id}/permissions
**Description:** Get user permissions

### 8. PUT /users/{id}/permissions
**Description:** Update user permissions

**Request:**
```json
{
  "permissions": ["PATIENT_CREATE", "PATIENT_READ", "APPOINTMENT_CREATE"]
}
```

### 9. POST /users/{id}/reset-password
**Description:** Admin reset user password

---

## 🩺 Module 4: Patient Management

### 1. GET /patients
**Description:** Get all patients  
**Auto-filtered by:** `hospitalId`

**Query Params:**
- `page`, `size`, `search`, `activeIndicator`
- `branchId` (optional)
- `gender` (optional)
- `bloodGroup` (optional)
- `registrationDateFrom` (optional)
- `registrationDateTo` (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "branchName": "Main Branch",
        "patientNumber": "PAT-2024-0001",
        "firstName": "Jane",
        "lastName": "Smith",
        "fullName": "Jane Smith",
        "dateOfBirth": "1985-03-20",
        "age": 39,
        "gender": "FEMALE",
        "bloodGroup": "O+",
        "phone": "+1234567890",
        "email": "jane.smith@email.com",
        "address": "456 Patient Street",
        "city": "New York",
        "state": "NY",
        "country": "USA",
        "zipCode": "10002",
        "emergencyContactName": "John Smith",
        "emergencyContactPhone": "+1234567899",
        "emergencyContactRelation": "Husband",
        "insuranceProvider": "Blue Cross",
        "insurancePolicyNumber": "INS-123456",
        "insuranceValidUpto": "2025-12-31",
        "maritalStatus": "MARRIED",
        "occupation": "Teacher",
        "nationalId": "SSN-123-45-6789",
        "photoUrl": "https://photo-url.com/patient.jpg",
        "registrationDate": "2024-01-15T00:00:00.000Z",
        "lastVisitDate": "2024-01-20T00:00:00.000Z",
        "totalVisits": 5,
        "activeIndicator": "A",
        "createdAt": "2024-01-15T00:00:00.000Z",
        "notes": "Allergic to penicillin"
      }
    ],
    "totalElements": 500,
    "totalPages": 25
  }
}
```

### 2. GET /patients/{id}
**Description:** Get patient by ID with full details including medical history

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "patientNumber": "PAT-2024-0001",
    "firstName": "Jane",
    "lastName": "Smith",
    "medicalHistory": [
      {
        "id": 1,
        "condition": "Hypertension",
        "diagnosedDate": "2020-05-10",
        "status": "ONGOING",
        "notes": "Controlled with medication"
      }
    ],
    "allergies": [
      {
        "id": 1,
        "allergen": "Penicillin",
        "reaction": "Rash",
        "severity": "MODERATE"
      }
    ],
    "chronicDiseases": ["Hypertension", "Diabetes Type 2"],
    "currentMedications": [
      {
        "medicationName": "Metformin",
        "dosage": "500mg",
        "frequency": "Twice daily"
      }
    ],
    "appointments": [...],
    "prescriptions": [...],
    "labReports": [...]
  }
}
```

### 3. POST /patients
**Request:**
```json
{
  "branchId": 1,
  "firstName": "Jane",
  "lastName": "Smith",
  "dateOfBirth": "1985-03-20",
  "gender": "FEMALE",
  "bloodGroup": "O+",
  "phone": "+1234567890",
  "email": "jane.smith@email.com",
  "address": "456 Patient Street",
  "city": "New York",
  "state": "NY",
  "country": "USA",
  "zipCode": "10002",
  "emergencyContactName": "John Smith",
  "emergencyContactPhone": "+1234567899",
  "emergencyContactRelation": "Husband",
  "insuranceProvider": "Blue Cross",
  "insurancePolicyNumber": "INS-123456",
  "insuranceValidUpto": "2025-12-31",
  "maritalStatus": "MARRIED",
  "occupation": "Teacher",
  "nationalId": "SSN-123-45-6789",
  "allergies": ["Penicillin"],
  "chronicDiseases": ["Hypertension"],
  "notes": "Allergic to penicillin"
}
```

### 4. PUT /patients/{id}
### 5. DELETE /patients/{id}
### 6. GET /patients/{id}/appointments
### 7. GET /patients/{id}/prescriptions
### 8. GET /patients/{id}/lab-reports
### 9. GET /patients/{id}/billing-history
### 10. GET /patients/search
**Query Params:** `query` (searches name, phone, patientNumber, email)

---

## 👨‍⚕️ Module 5: Doctor Management

### 1. GET /doctors
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "branchName": "Main Branch",
        "userId": 10,
        "doctorNumber": "DOC-001",
        "firstName": "Dr. Sarah",
        "lastName": "Johnson",
        "fullName": "Dr. Sarah Johnson",
        "email": "sarah.johnson@hospital.com",
        "phone": "+1234567890",
        "specialization": "Cardiology",
        "subSpecialization": "Interventional Cardiology",
        "qualification": "MD, DM (Cardiology)",
        "experience": 15,
        "licenseNumber": "MED-LIC-12345",
        "licenseExpiryDate": "2026-12-31",
        "department": "Cardiology",
        "designation": "Senior Consultant",
        "consultationFee": 150.00,
        "followupFee": 75.00,
        "photoUrl": "https://photo-url.com/doctor.jpg",
        "signatureUrl": "https://signature-url.com/signature.png",
        "dateOfJoining": "2020-01-15",
        "availability": "MON,TUE,WED,THU,FRI",
        "consultationTime": "09:00-17:00",
        "avgRating": 4.8,
        "totalReviews": 250,
        "totalPatients": 1500,
        "activeIndicator": "A",
        "createdAt": "2020-01-15T00:00:00.000Z"
      }
    ]
  }
}
```

### 2. GET /doctors/{id}
### 3. POST /doctors
**Request:**
```json
{
  "branchId": 1,
  "userId": 10,
  "doctorNumber": "DOC-001",
  "firstName": "Dr. Sarah",
  "lastName": "Johnson",
  "email": "sarah.johnson@hospital.com",
  "phone": "+1234567890",
  "specialization": "Cardiology",
  "subSpecialization": "Interventional Cardiology",
  "qualification": "MD, DM (Cardiology)",
  "experience": 15,
  "licenseNumber": "MED-LIC-12345",
  "licenseExpiryDate": "2026-12-31",
  "department": "Cardiology",
  "designation": "Senior Consultant",
  "consultationFee": 150.00,
  "followupFee": 75.00,
  "dateOfJoining": "2020-01-15",
  "availability": ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"],
  "consultationStartTime": "09:00",
  "consultationEndTime": "17:00"
}
```

### 4. PUT /doctors/{id}
### 5. DELETE /doctors/{id}
### 6. GET /doctors/{id}/schedule
**Description:** Get doctor's schedule

**Response:**
```json
{
  "success": true,
  "data": {
    "doctorId": 1,
    "schedules": [
      {
        "id": 1,
        "dayOfWeek": "MONDAY",
        "startTime": "09:00",
        "endTime": "17:00",
        "slotDuration": 15,
        "maxPatients": 20,
        "isAvailable": true
      }
    ]
  }
}
```

### 7. POST /doctors/{id}/schedule
**Description:** Create/Update doctor schedule

### 8. GET /doctors/{id}/appointments
### 9. GET /doctors/{id}/patients
### 10. GET /doctors/by-specialization/{specialization}
### 11. GET /doctors/{id}/availability
**Query Params:** `date` (returns available slots for a specific date)

**Response:**
```json
{
  "success": true,
  "data": {
    "doctorId": 1,
    "date": "2024-01-20",
    "availableSlots": [
      {
        "slotTime": "09:00",
        "isAvailable": true
      },
      {
        "slotTime": "09:15",
        "isAvailable": false
      },
      {
        "slotTime": "09:30",
        "isAvailable": true
      }
    ]
  }
}
```

### 12. GET /doctors/{id}/reviews
### 13. POST /doctors/{id}/reviews

---

## 📅 Module 6: Appointment Management

### 1. GET /appointments
**Query Params:**
- `page`, `size`, `search`, `activeIndicator`
- `branchId` (optional)
- `doctorId` (optional)
- `patientId` (optional)
- `status` (optional: SCHEDULED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW)
- `appointmentDateFrom` (optional)
- `appointmentDateTo` (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "branchName": "Main Branch",
        "appointmentNumber": "APT-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "patientPhone": "+1234567890",
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "specialization": "Cardiology",
        "appointmentDate": "2024-01-20",
        "appointmentTime": "10:00",
        "slotDuration": 15,
        "appointmentType": "CONSULTATION",
        "status": "SCHEDULED",
        "priority": "NORMAL",
        "reasonForVisit": "Regular checkup",
        "symptoms": "Chest pain, fatigue",
        "consultationFee": 150.00,
        "isPaid": false,
        "isFollowup": false,
        "parentAppointmentId": null,
        "notes": "Patient requested morning slot",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. GET /appointments/{id}
### 3. POST /appointments
**Request:**
```json
{
  "branchId": 1,
  "patientId": 5,
  "doctorId": 10,
  "appointmentDate": "2024-01-20",
  "appointmentTime": "10:00",
  "appointmentType": "CONSULTATION",
  "reasonForVisit": "Regular checkup",
  "symptoms": "Chest pain, fatigue",
  "priority": "NORMAL",
  "isFollowup": false,
  "notes": "Patient requested morning slot"
}
```

### 4. PUT /appointments/{id}
### 5. DELETE /appointments/{id}
### 6. PATCH /appointments/{id}/status
**Request:**
```json
{
  "status": "CONFIRMED",
  "notes": "Confirmed via phone call"
}
```

### 7. PATCH /appointments/{id}/cancel
**Request:**
```json
{
  "reason": "Patient unavailable",
  "cancelledBy": "PATIENT"
}
```

### 8. GET /appointments/today
**Description:** Get today's appointments for current branch

### 9. GET /appointments/upcoming
**Description:** Get upcoming appointments (next 7 days)

### 10. POST /appointments/{id}/reschedule
**Request:**
```json
{
  "newDate": "2024-01-25",
  "newTime": "14:00",
  "reason": "Doctor unavailable"
}
```

### 11. GET /appointments/calendar
**Query Params:** `startDate`, `endDate`, `doctorId`, `branchId`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-01-20",
      "appointments": [
        {
          "id": 1,
          "time": "10:00",
          "patientName": "Jane Smith",
          "doctorName": "Dr. Sarah Johnson",
          "status": "SCHEDULED"
        }
      ],
      "totalAppointments": 15
    }
  ]
}
```

---

## 🔬 Module 7: Laboratory Management

### 1. GET /lab-tests
**Description:** Get lab test catalog

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "testCode": "CBC-001",
        "testName": "Complete Blood Count",
        "category": "HEMATOLOGY",
        "department": "Pathology",
        "description": "Full blood panel analysis",
        "price": 50.00,
        "sampleType": "BLOOD",
        "sampleVolume": "5ml",
        "preparationInstructions": "Fasting 8-12 hours",
        "reportDeliveryTime": 24,
        "normalRange": "See report for specific values",
        "methodology": "Automated Analyzer",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. GET /lab-tests/{id}
### 3. POST /lab-tests
### 4. PUT /lab-tests/{id}
### 5. DELETE /lab-tests/{id}

### 6. GET /lab-requests
**Description:** Get lab test requests

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "requestNumber": "LAB-REQ-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "patientAge": 39,
        "patientGender": "FEMALE",
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "requestDate": "2024-01-20T10:00:00.000Z",
        "status": "PENDING",
        "priority": "NORMAL",
        "tests": [
          {
            "testId": 1,
            "testName": "Complete Blood Count",
            "testCode": "CBC-001",
            "price": 50.00,
            "status": "PENDING"
          }
        ],
        "totalAmount": 50.00,
        "isPaid": false,
        "sampleCollectionDate": null,
        "expectedReportDate": "2024-01-21T10:00:00.000Z",
        "notes": "Fasting sample required",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 7. POST /lab-requests
**Request:**
```json
{
  "branchId": 1,
  "patientId": 5,
  "doctorId": 10,
  "appointmentId": 1,
  "priority": "URGENT",
  "tests": [1, 2, 3],
  "clinicalHistory": "Patient presenting with fatigue",
  "provisionalDiagnosis": "Anemia suspected",
  "notes": "Fasting sample required"
}
```

### 8. GET /lab-requests/{id}
### 9. PUT /lab-requests/{id}
### 10. PATCH /lab-requests/{id}/status
### 11. PATCH /lab-requests/{id}/collect-sample
**Request:**
```json
{
  "sampleCollectedBy": 15,
  "sampleCollectionDate": "2024-01-20T14:00:00.000Z",
  "notes": "Sample collected successfully"
}
```

### 12. GET /lab-reports
**Description:** Get lab reports

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "labRequestId": 1,
        "reportNumber": "LAB-RPT-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "reportDate": "2024-01-21T10:00:00.000Z",
        "status": "COMPLETED",
        "verifiedBy": 20,
        "verifiedByName": "Dr. Lab Manager",
        "verifiedDate": "2024-01-21T11:00:00.000Z",
        "reportUrl": "https://reports.com/lab-report-1.pdf",
        "tests": [
          {
            "testId": 1,
            "testName": "Complete Blood Count",
            "parameters": [
              {
                "parameterName": "Hemoglobin",
                "value": "13.5",
                "unit": "g/dL",
                "normalRange": "12-16",
                "status": "NORMAL"
              }
            ]
          }
        ],
        "overallResult": "NORMAL",
        "remarks": "All parameters within normal limits",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 13. POST /lab-reports
### 14. PUT /lab-reports/{id}
### 15. POST /lab-reports/{id}/verify
### 16. GET /lab-reports/{id}/download

---

## 💊 Module 8: Prescription Management

### 1. GET /prescriptions
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "prescriptionNumber": "PRX-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "patientAge": 39,
        "patientGender": "FEMALE",
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "appointmentId": 1,
        "prescriptionDate": "2024-01-20",
        "diagnosis": "Hypertension",
        "chiefComplaints": "Headache, dizziness",
        "vitalSigns": {
          "temperature": "98.6",
          "bloodPressure": "140/90",
          "pulse": "80",
          "respiratoryRate": "16",
          "oxygenSaturation": "98"
        },
        "medicines": [
          {
            "id": 1,
            "medicineName": "Amlodipine",
            "genericName": "Amlodipine Besylate",
            "dosage": "5mg",
            "frequency": "Once daily",
            "duration": "30 days",
            "route": "ORAL",
            "timing": "AFTER_FOOD",
            "quantity": 30,
            "instructions": "Take in morning"
          }
        ],
        "labTests": ["Complete Blood Count", "Lipid Profile"],
        "advice": "Regular exercise, low salt diet",
        "followupDate": "2024-02-20",
        "status": "ACTIVE",
        "activeIndicator": "A",
        "createdAt": "2024-01-20T10:30:00.000Z"
      }
    ]
  }
}
```

### 2. GET /prescriptions/{id}
### 3. POST /prescriptions
**Request:**
```json
{
  "branchId": 1,
  "patientId": 5,
  "doctorId": 10,
  "appointmentId": 1,
  "diagnosis": "Hypertension",
  "chiefComplaints": "Headache, dizziness",
  "vitalSigns": {
    "temperature": "98.6",
    "bloodPressure": "140/90",
    "pulse": "80",
    "respiratoryRate": "16",
    "oxygenSaturation": "98",
    "weight": "70",
    "height": "165"
  },
  "medicines": [
    {
      "medicineName": "Amlodipine",
      "genericName": "Amlodipine Besylate",
      "dosage": "5mg",
      "frequency": "Once daily",
      "duration": "30 days",
      "route": "ORAL",
      "timing": "AFTER_FOOD",
      "quantity": 30,
      "instructions": "Take in morning"
    }
  ],
  "labTests": [1, 2],
  "advice": "Regular exercise, low salt diet",
  "followupDate": "2024-02-20"
}
```

### 4. PUT /prescriptions/{id}
### 5. DELETE /prescriptions/{id}
### 6. GET /prescriptions/{id}/print
### 7. GET /prescriptions/patient/{patientId}

---

## 📦 Module 9: Inventory/Stock Management

### 1. GET /inventory/items
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "itemCode": "MED-001",
        "itemName": "Paracetamol 500mg",
        "category": "MEDICINE",
        "subCategory": "Analgesics",
        "manufacturer": "ABC Pharma",
        "genericName": "Paracetamol",
        "unit": "TABLET",
        "currentStock": 500,
        "minStockLevel": 100,
        "maxStockLevel": 1000,
        "reorderPoint": 150,
        "purchasePrice": 0.50,
        "sellingPrice": 1.00,
        "mrp": 1.20,
        "taxPercentage": 5.0,
        "location": "Shelf A-1",
        "batchNumber": "BATCH-2024-001",
        "expiryDate": "2025-12-31",
        "supplier": "XYZ Distributors",
        "description": "Pain relief medication",
        "stockStatus": "IN_STOCK",
        "activeIndicator": "A",
        "lastRestockDate": "2024-01-15T00:00:00.000Z"
      }
    ]
  }
}
```

### 2. GET /inventory/items/{id}
### 3. POST /inventory/items
### 4. PUT /inventory/items/{id}
### 5. DELETE /inventory/items/{id}

### 6. GET /inventory/low-stock
**Description:** Get items below reorder point

### 7. GET /inventory/expiring-soon
**Query Params:** `days` (default: 30)

### 8. GET /inventory/stock-movements
**Description:** Get stock in/out history

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "itemId": 1,
        "itemName": "Paracetamol 500mg",
        "movementType": "IN",
        "quantity": 100,
        "batchNumber": "BATCH-2024-001",
        "expiryDate": "2025-12-31",
        "purchasePrice": 0.50,
        "supplier": "XYZ Distributors",
        "reference": "PO-2024-001",
        "movementDate": "2024-01-15T10:00:00.000Z",
        "performedBy": 1,
        "performedByName": "John Doe",
        "notes": "Regular stock replenishment"
      }
    ]
  }
}
```

### 9. POST /inventory/stock-movements
**Request:**
```json
{
  "itemId": 1,
  "movementType": "IN",
  "quantity": 100,
  "batchNumber": "BATCH-2024-001",
  "expiryDate": "2025-12-31",
  "purchasePrice": 0.50,
  "supplier": "XYZ Distributors",
  "reference": "PO-2024-001",
  "notes": "Regular stock replenishment"
}
```

### 10. POST /inventory/stock-adjustment
**Request:**
```json
{
  "itemId": 1,
  "adjustmentType": "DAMAGE",
  "quantity": 10,
  "reason": "Expired items",
  "notes": "Removed damaged stock"
}
```

### 11. GET /inventory/purchase-orders
### 12. POST /inventory/purchase-orders
### 13. GET /inventory/stock-reports

---

## 💰 Module 10: Billing & Invoice Management

### 1. GET /billing/invoices
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "invoiceNumber": "INV-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "appointmentId": 1,
        "invoiceDate": "2024-01-20",
        "dueDate": "2024-01-27",
        "items": [
          {
            "id": 1,
            "itemType": "CONSULTATION",
            "description": "Cardiology Consultation",
            "quantity": 1,
            "unitPrice": 150.00,
            "discount": 0,
            "taxPercentage": 0,
            "amount": 150.00
          },
          {
            "id": 2,
            "itemType": "LAB_TEST",
            "description": "Complete Blood Count",
            "quantity": 1,
            "unitPrice": 50.00,
            "discount": 5.00,
            "taxPercentage": 5,
            "amount": 47.25
          }
        ],
        "subtotal": 200.00,
        "totalDiscount": 5.00,
        "totalTax": 2.25,
        "totalAmount": 197.25,
        "paidAmount": 197.25,
        "dueAmount": 0,
        "paymentStatus": "PAID",
        "paymentMode": "CARD",
        "transactionId": "TXN-123456",
        "paymentDate": "2024-01-20T11:00:00.000Z",
        "notes": "Payment received",
        "activeIndicator": "A",
        "createdAt": "2024-01-20T10:30:00.000Z"
      }
    ]
  }
}
```

### 2. GET /billing/invoices/{id}
### 3. POST /billing/invoices
**Request:**
```json
{
  "branchId": 1,
  "patientId": 5,
  "appointmentId": 1,
  "dueDate": "2024-01-27",
  "items": [
    {
      "itemType": "CONSULTATION",
      "description": "Cardiology Consultation",
      "quantity": 1,
      "unitPrice": 150.00,
      "discount": 0,
      "taxPercentage": 0
    }
  ],
  "notes": "Regular consultation"
}
```

### 4. PUT /billing/invoices/{id}
### 5. DELETE /billing/invoices/{id}
### 6. POST /billing/invoices/{id}/payment
**Request:**
```json
{
  "amount": 197.25,
  "paymentMode": "CARD",
  "transactionId": "TXN-123456",
  "paymentDate": "2024-01-20T11:00:00.000Z",
  "notes": "Payment received"
}
```

### 7. GET /billing/invoices/{id}/print
### 8. GET /billing/payments
### 9. GET /billing/outstanding
### 10. GET /billing/reports

---

## 🏥 Module 11: Department Management

### 1. GET /departments
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "departmentCode": "CARDIO",
        "departmentName": "Cardiology",
        "description": "Heart and cardiovascular care",
        "headOfDepartment": 10,
        "hodName": "Dr. Sarah Johnson",
        "floor": "3rd Floor",
        "extension": "301",
        "email": "cardiology@hospital.com",
        "totalDoctors": 5,
        "totalStaff": 15,
        "totalBeds": 20,
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. GET /departments/{id}
### 3. POST /departments
### 4. PUT /departments/{id}
### 5. DELETE /departments/{id}
### 6. GET /departments/{id}/doctors
### 7. GET /departments/{id}/staff

---

## 🛏️ Module 12: Room/Ward Management

### 1. GET /rooms
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "roomNumber": "301-A",
        "roomType": "PRIVATE",
        "departmentId": 1,
        "departmentName": "Cardiology",
        "floor": "3rd Floor",
        "totalBeds": 1,
        "availableBeds": 0,
        "occupiedBeds": 1,
        "chargePerDay": 500.00,
        "amenities": ["AC", "TV", "Attached Bathroom"],
        "status": "OCCUPIED",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. GET /rooms/{id}
### 3. POST /rooms
### 4. PUT /rooms/{id}
### 5. DELETE /rooms/{id}
### 6. GET /rooms/available
### 7. GET /admissions
**Description:** Patient admissions

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "admissionNumber": "ADM-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "roomId": 1,
        "roomNumber": "301-A",
        "admissionDate": "2024-01-20T08:00:00.000Z",
        "dischargeDate": null,
        "admissionType": "EMERGENCY",
        "diagnosis": "Acute Myocardial Infarction",
        "status": "ADMITTED",
        "totalDays": 1,
        "totalCharges": 500.00,
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 8. POST /admissions
### 9. PUT /admissions/{id}
### 10. POST /admissions/{id}/discharge

---

## 💊 Module 13: Pharmacy Management

### 1. GET /pharmacy/medicines
### 2. GET /pharmacy/sales
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "saleNumber": "SALE-2024-0001",
        "saleDate": "2024-01-20T14:00:00.000Z",
        "patientId": 5,
        "patientName": "Jane Smith",
        "prescriptionId": 1,
        "items": [
          {
            "medicineId": 1,
            "medicineName": "Paracetamol 500mg",
            "quantity": 10,
            "batchNumber": "BATCH-2024-001",
            "expiryDate": "2025-12-31",
            "unitPrice": 1.00,
            "discount": 0,
            "amount": 10.00
          }
        ],
        "subtotal": 10.00,
        "discount": 0,
        "tax": 0.50,
        "totalAmount": 10.50,
        "paymentMode": "CASH",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 3. POST /pharmacy/sales
### 4. GET /pharmacy/sales/{id}
### 5. GET /pharmacy/sales/{id}/print

---

## 🏥 Module 14: Insurance Management

### 1. GET /insurance/providers
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "providerName": "Blue Cross Blue Shield",
        "providerCode": "BCBS",
        "contactPerson": "John Manager",
        "email": "john@bcbs.com",
        "phone": "+1234567890",
        "address": "123 Insurance Street",
        "tpaName": "ABC TPA",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. POST /insurance/providers
### 3. PUT /insurance/providers/{id}
### 4. GET /insurance/claims
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "claimNumber": "CLM-2024-0001",
        "patientId": 5,
        "patientName": "Jane Smith",
        "policyNumber": "INS-123456",
        "providerId": 1,
        "providerName": "Blue Cross Blue Shield",
        "invoiceId": 1,
        "invoiceNumber": "INV-2024-0001",
        "claimAmount": 500.00,
        "approvedAmount": 450.00,
        "claimDate": "2024-01-21",
        "status": "APPROVED",
        "remarks": "Claim approved",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 5. POST /insurance/claims
### 6. PUT /insurance/claims/{id}
### 7. PATCH /insurance/claims/{id}/status

---

## 📊 Module 15: Reports & Analytics

### 1. GET /reports/dashboard
**Description:** Dashboard analytics

**Response:**
```json
{
  "success": true,
  "data": {
    "totalPatients": 5000,
    "patientsThisMonth": 150,
    "totalAppointments": 10000,
    "appointmentsToday": 25,
    "appointmentsThisWeek": 120,
    "totalRevenue": 150000.00,
    "revenueThisMonth": 25000.00,
    "pendingPayments": 5000.00,
    "occupancyRate": 75.5,
    "doctorUtilization": 85.2,
    "topDoctors": [
      {
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "totalAppointments": 250,
        "revenue": 37500.00
      }
    ],
    "appointmentsByStatus": {
      "SCHEDULED": 50,
      "COMPLETED": 200,
      "CANCELLED": 10
    },
    "revenueByDepartment": [
      {
        "department": "Cardiology",
        "revenue": 50000.00
      }
    ],
    "patientsByGender": {
      "MALE": 2500,
      "FEMALE": 2400,
      "OTHER": 100
    }
  }
}
```

### 2. GET /reports/patient-statistics
### 3. GET /reports/appointment-statistics
### 4. GET /reports/revenue-statistics
**Query Params:** `startDate`, `endDate`, `branchId`, `departmentId`

### 5. GET /reports/doctor-performance
### 6. GET /reports/inventory-statistics
### 7. GET /reports/lab-statistics
### 8. GET /reports/export
**Query Params:** `reportType`, `format` (PDF, EXCEL, CSV), `startDate`, `endDate`

---

## 📢 Module 16: Campaign Management

### 1. GET /campaigns
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "campaignName": "Free Health Checkup",
        "campaignType": "HEALTH_CAMP",
        "description": "Free basic health screening",
        "startDate": "2024-02-01",
        "endDate": "2024-02-07",
        "targetAudience": "Senior Citizens",
        "budget": 5000.00,
        "status": "ACTIVE",
        "totalReach": 1000,
        "totalParticipants": 150,
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. POST /campaigns
### 3. PUT /campaigns/{id}
### 4. DELETE /campaigns/{id}
### 5. GET /campaigns/{id}/participants

---

## 🔔 Module 17: Notifications

### 1. GET /notifications
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "userId": 1,
        "title": "New Appointment",
        "message": "You have a new appointment scheduled",
        "type": "APPOINTMENT",
        "referenceId": 1,
        "isRead": false,
        "createdAt": "2024-01-20T10:00:00.000Z"
      }
    ],
    "unreadCount": 5
  }
}
```

### 2. PATCH /notifications/{id}/read
### 3. PATCH /notifications/mark-all-read
### 4. DELETE /notifications/{id}
### 5. GET /notifications/unread-count

---

## ⚙️ Module 18: Settings

### 1. GET /settings
**Response:**
```json
{
  "success": true,
  "data": {
    "hospitalSettings": {
      "name": "City Hospital",
      "logo": "url",
      "timezone": "America/New_York",
      "currency": "USD",
      "dateFormat": "MM/DD/YYYY",
      "timeFormat": "12h"
    },
    "appointmentSettings": {
      "slotDuration": 15,
      "bookingAdvanceDays": 30,
      "cancellationHours": 24,
      "allowOnlineBooking": true
    },
    "billingSettings": {
      "taxEnabled": true,
      "defaultTaxRate": 5.0,
      "paymentModes": ["CASH", "CARD", "UPI", "INSURANCE"]
    }
  }
}
```

### 2. PUT /settings
### 3. GET /settings/roles
### 4. POST /settings/roles
### 5. GET /settings/permissions

---

## ⏰ Module 19: Attendance Tracking

### 1. GET /attendance
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "userId": 10,
        "userName": "Dr. Sarah Johnson",
        "date": "2024-01-20",
        "checkInTime": "08:00:00",
        "checkOutTime": "17:00:00",
        "status": "PRESENT",
        "workHours": 9.0,
        "notes": ""
      }
    ]
  }
}
```

### 2. POST /attendance/check-in
### 3. POST /attendance/check-out
### 4. GET /attendance/summary
**Query Params:** `userId`, `startDate`, `endDate`

---

## 💸 Module 20: Expense Management

### 1. GET /expenses
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "branchId": 1,
        "expenseNumber": "EXP-2024-0001",
        "category": "UTILITIES",
        "subCategory": "Electricity",
        "amount": 1500.00,
        "expenseDate": "2024-01-20",
        "paymentMode": "BANK_TRANSFER",
        "paidTo": "Power Company",
        "description": "Monthly electricity bill",
        "receiptUrl": "https://receipts.com/exp-1.pdf",
        "approvedBy": 1,
        "status": "APPROVED",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. POST /expenses
### 3. PUT /expenses/{id}
### 4. DELETE /expenses/{id}
### 5. GET /expenses/categories

---

## 🏪 Module 21: Vendor Management

### 1. GET /vendors
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "hospitalId": 1,
        "vendorCode": "VEN-001",
        "vendorName": "ABC Medical Supplies",
        "vendorType": "SUPPLIER",
        "contactPerson": "John Vendor",
        "email": "john@abcmedical.com",
        "phone": "+1234567890",
        "address": "123 Vendor Street",
        "city": "New York",
        "state": "NY",
        "country": "USA",
        "zipCode": "10001",
        "gstNumber": "GST123456",
        "panNumber": "PAN123456",
        "bankName": "Bank of America",
        "accountNumber": "1234567890",
        "ifscCode": "IFSC0001",
        "paymentTerms": "Net 30",
        "creditLimit": 50000.00,
        "outstandingAmount": 5000.00,
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. POST /vendors
### 3. PUT /vendors/{id}
### 4. DELETE /vendors/{id}
### 5. GET /vendors/{id}/transactions

---

## 📋 Module 22: Medical Records

### 1. GET /medical-records
**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "patientId": 5,
        "patientName": "Jane Smith",
        "recordType": "DISCHARGE_SUMMARY",
        "recordDate": "2024-01-25",
        "doctorId": 10,
        "doctorName": "Dr. Sarah Johnson",
        "diagnosis": "Acute Myocardial Infarction",
        "treatment": "Angioplasty performed",
        "notes": "Patient recovered well",
        "documentUrl": "https://records.com/record-1.pdf",
        "activeIndicator": "A"
      }
    ]
  }
}
```

### 2. POST /medical-records
### 3. GET /medical-records/{id}
### 4. DELETE /medical-records/{id}
### 5. GET /medical-records/patient/{patientId}

---

## 🔧 Common Response Structures

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  },
  "timestamp": "2024-01-20T10:00:00.000Z",
  "path": "/api/v1/users"
}
```

### Pagination Metadata
```json
{
  "content": [...],
  "totalElements": 100,
  "totalPages": 5,
  "currentPage": 0,
  "size": 20,
  "first": true,
  "last": false
}
```

---

## 🔑 Common Query Parameters

All list endpoints support:
- `page` (integer, default: 0)
- `size` (integer, default: 20, max: 100)
- `search` (string)
- `sortBy` (string, default: "id")
- `sortDirection` (ASC/DESC, default: ASC)
- `activeIndicator` (A/I/D)

---

## 🔒 Security Headers

All requests (except auth) require:
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
X-Hospital-Id: {hospital_id} (optional, extracted from JWT)
X-Branch-Id: {branch_id} (optional, for branch-specific operations)
```

---

## 📝 Error Codes

- `400` - Bad Request / Validation Error
- `401` - Unauthorized (Invalid/Expired Token)
- `403` - Forbidden (Insufficient Permissions)
- `404` - Not Found
- `409` - Conflict (Duplicate Entry)
- `422` - Unprocessable Entity
- `500` - Internal Server Error

---

## 🎯 Multi-Tenant Filtering

All endpoints automatically filter by `hospitalId` from JWT token.  
Branch-specific endpoints filter by `branchId` when provided in headers or user context.

---

**Generated for MediCare Pro - Premium Doctor Management System**  
**Date:** January 2024  
**Version:** 1.0
