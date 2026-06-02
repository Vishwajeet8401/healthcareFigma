# ChatGPT Prompt: Generate Complete Java Spring Boot Backend for MediCare Pro

---

## 🎯 COPY THIS ENTIRE PROMPT TO CHATGPT

---

I need you to generate a **complete, production-ready Java 17 Spring Boot backend** for an enterprise-grade SaaS application called **"MediCare Pro"** - a Premium Doctor Management System for managing medical clinics with multiple branches.

---

## 📋 PROJECT OVERVIEW

**Application Name:** MediCare Pro  
**Type:** Enterprise SaaS - Multi-tenant Hospital Management System  
**Tech Stack:** Java 17, Spring Boot 3.2+, PostgreSQL, Flyway, JWT, Spring Security  
**Deployment:**
- **Dev Server:** http://localhost:8080
- **Production Server:** https://tools.infinitiosoftware.com/appointment

---

## 🏗️ ARCHITECTURE REQUIREMENTS

### 1. **Multi-Tenant Architecture**
- **Tenant Isolation:** All data filtered by `hospital_id`
- **Automatic Filtering:** Use Spring Security Context to auto-inject `hospitalId` from JWT token
- **Implementation:** 
  - Add `hospital_id` column to ALL domain tables
  - Create `@TenantFilter` aspect or JPA filter to automatically filter queries
  - Extract `hospitalId` from JWT and apply to all repository queries
  - Super Admin can see all hospitals, regular users only see their hospital data

### 2. **Soft Delete Pattern**
- **NO HARD DELETES** - Use soft delete for ALL entities
- **Active Indicator:** Every entity must have `active_indicator` column (CHAR(1))
  - `'A'` = Active
  - `'I'` = Inactive  
  - `'D'` = Deleted (Soft Delete)
- **Implementation:**
  - Add `@SQLDelete` annotation to set `active_indicator = 'D'`
  - Add `@Where(clause = "active_indicator != 'D'")` to exclude deleted records
  - Default value: `'A'`

### 3. **Audit Fields**
Every entity must have:
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)
- `created_by` (BIGINT - references user_id)
- `updated_by` (BIGINT - references user_id)
- Use `@CreatedDate`, `@LastModifiedDate`, `@CreatedBy`, `@LastModifiedBy` annotations

### 4. **Security & Authentication**
- **JWT Token-based authentication**
- **Role-Based Access Control (RBAC)** with permissions
- **Roles:** SUPER_ADMIN, ADMIN, DOCTOR, NURSE, RECEPTIONIST, PHARMACIST, LAB_TECHNICIAN
- **Permissions:** Fine-grained (e.g., PATIENT_CREATE, PATIENT_READ, APPOINTMENT_UPDATE)
- **Password Encryption:** BCrypt
- **Token Expiry:** Access Token (1 hour), Refresh Token (7 days)

### 5. **Database Schema**
- **Database:** PostgreSQL 14+
- **Migration Tool:** Flyway
- **Naming Convention:** 
  - Tables: snake_case (e.g., `patient_records`)
  - Columns: snake_case
  - Indexes: `idx_tablename_columnname`
  - Foreign Keys: `fk_tablename_columnname`

### 6. **API Standards**
- **Base URL:** `/api/v1`
- **RESTful conventions**
- **Response Format:**
  ```json
  {
    "success": true/false,
    "data": {...},
    "message": "Success message",
    "error": {...} // only if success = false
  }
  ```
- **Pagination:** Use Spring Data Pageable
- **Error Handling:** Global exception handler with proper HTTP status codes

### 7. **Code Structure**
```
src/main/java/com/infinitio/medicare/
├── config/
│   ├── SecurityConfig.java
│   ├── JwtConfig.java
│   ├── TenantFilterConfig.java
│   ├── SwaggerConfig.java
│   └── AuditConfig.java
├── entity/
│   ├── BaseEntity.java (abstract with audit fields)
│   ├── Hospital.java
│   ├── Branch.java
│   ├── User.java
│   ├── Patient.java
│   ├── Doctor.java
│   ├── Appointment.java
│   └── ... (all 22 modules)
├── dto/
│   ├── request/
│   │   ├── LoginRequest.java
│   │   ├── PatientRequest.java
│   │   └── ... (all request DTOs)
│   ├── response/
│   │   ├── ApiResponse.java
│   │   ├── PatientResponse.java
│   │   └── ... (all response DTOs)
├── repository/
│   ├── HospitalRepository.java
│   ├── PatientRepository.java
│   └── ... (all repositories with custom queries)
├── service/
│   ├── AuthService.java
│   ├── PatientService.java
│   └── ... (all service interfaces & implementations)
├── controller/
│   ├── AuthController.java
│   ├── PatientController.java
│   └── ... (all REST controllers)
├── security/
│   ├── JwtTokenProvider.java
│   ├── JwtAuthenticationFilter.java
│   ├── UserDetailsServiceImpl.java
│   └── TenantContext.java
├── exception/
│   ├── GlobalExceptionHandler.java
│   ├── ResourceNotFoundException.java
│   ├── UnauthorizedException.java
│   └── ValidationException.java
├── util/
│   ├── DateUtil.java
│   └── StringUtil.java
└── MedicareProApplication.java

src/main/resources/
├── application.yml
├── application-dev.yml
├── application-prod.yml
└── db/migration/
    ├── V1__create_base_tables.sql
    ├── V2__create_patient_module.sql
    ├── V3__create_doctor_module.sql
    └── ... (all Flyway migrations)
```

---

## 📦 ALL 22 MODULES TO IMPLEMENT

Generate complete code for all these modules:

1. **Authentication & Authorization**
2. **Hospital Management**
3. **Branch Management**
4. **User Management**
5. **Patient Management**
6. **Doctor Management**
7. **Appointment Management**
8. **Laboratory Management** (Lab Tests, Requests, Reports)
9. **Prescription Management**
10. **Inventory/Stock Management**
11. **Billing & Invoice Management**
12. **Department Management**
13. **Room/Ward Management**
14. **Pharmacy Management**
15. **Insurance Management**
16. **Reports & Analytics** (Dashboard, Statistics)
17. **Campaign Management**
18. **Notification Management**
19. **Settings Management**
20. **Attendance Tracking**
21. **Expense Management**
22. **Vendor Management**
23. **Medical Records Management**

---

## 📄 API CONTRACTS

Below are the complete API contracts with all endpoints, request/response schemas for all 22 modules:

**[PASTE THE ENTIRE /API_CONTRACTS.md FILE CONTENT HERE]**

---

## ✅ IMPLEMENTATION REQUIREMENTS

### For Each Module, Generate:

1. **Entity Class**
   - Extend `BaseEntity` (with audit fields)
   - Include `hospital_id` for multi-tenancy
   - Include `active_indicator` for soft delete
   - Proper JPA annotations (`@Entity`, `@Table`, `@Column`)
   - Relationships with other entities
   - `@SQLDelete` and `@Where` for soft delete
   - Validation annotations (`@NotNull`, `@Size`, etc.)

2. **Repository Interface**
   - Extend `JpaRepository`
   - Custom query methods with `@Query`
   - Multi-tenant filtering built into queries
   - Methods to find by activeIndicator

3. **DTO Classes**
   - Request DTOs (for POST/PUT)
   - Response DTOs (for GET)
   - Validation annotations
   - Builder pattern or Lombok

4. **Service Interface & Implementation**
   - All CRUD operations
   - Business logic
   - Multi-tenant validation (ensure users only access their hospital data)
   - Soft delete implementation
   - Exception handling
   - Pagination support

5. **Controller Class**
   - RESTful endpoints matching API contracts
   - `@PreAuthorize` annotations for permission checks
   - Request validation
   - Proper HTTP status codes
   - Swagger annotations (`@Operation`, `@ApiResponse`)

6. **Flyway Migration SQL**
   - CREATE TABLE statements
   - Indexes (especially on hospital_id, active_indicator)
   - Foreign key constraints
   - Default values

### Configuration Files:

7. **application.yml**
   ```yaml
   spring:
     application:
       name: medicare-pro
     datasource:
       url: jdbc:postgresql://localhost:5432/medicare_db
       username: postgres
       password: postgres
     jpa:
       hibernate:
         ddl-auto: validate
       show-sql: true
     flyway:
       enabled: true
   
   jwt:
     secret: your-secret-key-here-change-in-production
     expiration: 3600000  # 1 hour
     refresh-expiration: 604800000  # 7 days
   ```

8. **SecurityConfig.java**
   - Configure JWT filter
   - Public endpoints: /auth/**, /swagger-ui/**, /v3/api-docs/**
   - All other endpoints require authentication

9. **TenantFilter (Multi-tenancy)**
   - Create `TenantContext` class to store current hospital_id in ThreadLocal
   - Create `@Aspect` to automatically inject hospital_id to queries
   - Extract hospital_id from JWT token

10. **Global Exception Handler**
    - Handle all exceptions
    - Return consistent error response format
    - Log errors

11. **Swagger/OpenAPI Configuration**
    - Auto-generate API documentation
    - Include JWT authentication in Swagger UI

12. **pom.xml** (Maven dependencies)
    ```xml
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
        </dependency>
        <dependency>
            <groupId>org.flywaydb</groupId>
            <artifactId>flyway-core</artifactId>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>0.11.5</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>0.11.5</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>0.11.5</version>
        </dependency>
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springdoc</groupId>
            <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
            <version>2.2.0</version>
        </dependency>
    </dependencies>
    ```

---

## 🎯 DELIVERABLES

Please generate:

### Phase 1: Foundation (Provide First)
1. **Project Structure** (folder organization)
2. **pom.xml** (complete with all dependencies)
3. **application.yml** (all environments)
4. **BaseEntity.java** (abstract entity with audit fields)
5. **ApiResponse.java** (standard response wrapper)
6. **SecurityConfig.java** (JWT + Spring Security)
7. **JwtTokenProvider.java** (token generation/validation)
8. **TenantContext.java** (multi-tenant context holder)
9. **GlobalExceptionHandler.java**
10. **SwaggerConfig.java**

### Phase 2: Authentication Module (Then This)
1. User entity, repository, service, controller
2. Role & Permission entities
3. AuthService (login, register, refresh token)
4. AuthController
5. DTOs (LoginRequest, RegisterRequest, AuthResponse)
6. Flyway migration for users/roles tables

### Phase 3: Core Modules (All 22 Modules)
For **EACH** of the 22 modules, provide:
- Entity
- Repository
- Request DTO
- Response DTO  
- Service Interface
- Service Implementation
- Controller
- Flyway Migration SQL

**Start with these in order:**
1. Hospital Management
2. Branch Management
3. Patient Management
4. Doctor Management
5. Appointment Management
6. Laboratory Management
7. Prescription Management
8. Inventory Management
9. Billing Management
10. ... (continue for all 22)

### Phase 4: Additional Features
1. **Dashboard/Analytics Service** (aggregated statistics)
2. **Notification Service** (email/SMS integration stubs)
3. **Report Generation Service** (PDF export stubs)
4. **File Upload Service** (for images, documents)

---

## 🔧 SPECIFIC IMPLEMENTATION NOTES

### Multi-Tenancy Implementation Example:
```java
@Aspect
@Component
public class TenantFilterAspect {
    
    @Before("execution(* com.infinitio.medicare.repository.*.*(..))")
    public void beforeRepositoryMethod(JoinPoint joinPoint) {
        Long hospitalId = TenantContext.getCurrentHospitalId();
        // Apply filter logic
    }
}
```

### Soft Delete Implementation Example:
```java
@Entity
@Table(name = "patients")
@SQLDelete(sql = "UPDATE patients SET active_indicator = 'D' WHERE id = ?")
@Where(clause = "active_indicator != 'D'")
public class Patient extends BaseEntity {
    
    @Column(name = "active_indicator", nullable = false, length = 1)
    private Character activeIndicator = 'A';
    
    // ... other fields
}
```

### Repository Example with Multi-Tenant:
```java
public interface PatientRepository extends JpaRepository<Patient, Long> {
    
    @Query("SELECT p FROM Patient p WHERE p.hospitalId = :hospitalId AND p.activeIndicator = 'A'")
    Page<Patient> findAllByHospitalId(@Param("hospitalId") Long hospitalId, Pageable pageable);
    
    Optional<Patient> findByIdAndHospitalIdAndActiveIndicator(Long id, Long hospitalId, Character activeIndicator);
}
```

### Service Example:
```java
@Service
public class PatientServiceImpl implements PatientService {
    
    @Override
    public PatientResponse createPatient(PatientRequest request) {
        Long hospitalId = TenantContext.getCurrentHospitalId();
        
        Patient patient = new Patient();
        patient.setHospitalId(hospitalId);
        patient.setFirstName(request.getFirstName());
        // ... set other fields
        patient.setActiveIndicator('A');
        
        Patient saved = patientRepository.save(patient);
        return mapToResponse(saved);
    }
}
```

---

## 📊 DATABASE SCHEMA NAMING

**Tables:**
- hospitals
- branches
- users
- roles
- permissions
- user_roles
- user_permissions
- patients
- doctors
- appointments
- prescriptions
- prescription_medicines
- lab_tests
- lab_requests
- lab_reports
- inventory_items
- stock_movements
- invoices
- invoice_items
- departments
- rooms
- admissions
- pharmacy_sales
- insurance_providers
- insurance_claims
- campaigns
- notifications
- expenses
- vendors
- medical_records
- attendance_records

---

## 🚀 EXECUTION INSTRUCTIONS

**Please generate the code in this order:**

1. **First Response:** Foundation files (pom.xml, configs, base classes)
2. **Second Response:** Authentication module (complete)
3. **Third Response:** Hospital + Branch + User Management modules
4. **Fourth Response:** Patient + Doctor Management modules
5. **Fifth Response:** Appointment + Lab + Prescription modules
6. **Sixth Response:** Inventory + Billing + Pharmacy modules
7. **Seventh Response:** Remaining modules (Insurance, Campaigns, etc.)
8. **Eighth Response:** All Flyway migration SQL files
9. **Ninth Response:** README.md with setup instructions

---

## ⚠️ CRITICAL REQUIREMENTS

✅ **MUST HAVE:**
- All 22 modules fully implemented
- Multi-tenant filtering on EVERY query
- Soft delete on ALL entities
- JWT authentication on all endpoints (except /auth/**)
- Role-based permissions
- Complete validation
- Proper exception handling
- Swagger documentation
- Flyway migrations for all tables
- Production-ready code quality

❌ **DO NOT:**
- Use hard deletes
- Skip hospital_id filtering
- Leave security vulnerabilities
- Use plain text passwords
- Skip input validation
- Generate incomplete code

---

## 📝 FINAL NOTES

- Use **Java 17** features where appropriate (records, switch expressions, etc.)
- Follow **SOLID principles**
- Use **Lombok** to reduce boilerplate
- Write **clean, maintainable code** with proper comments
- Include **JavaDoc** for public methods
- Use **meaningful variable/method names**
- Follow **Spring Boot best practices**
- Ensure code is **production-ready**, not just a prototype

---

## 🎯 START GENERATING NOW

Please begin with **Phase 1: Foundation** and provide the complete code for all configuration files, base classes, and security setup. Then proceed module by module as outlined above.

I'm ready to receive the complete implementation. Let's build this! 🚀
