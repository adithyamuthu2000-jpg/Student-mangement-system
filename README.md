# Student Management System

A beginner-friendly full-stack web application designed for colleges and universities to manage student records, monitor academic statistics, and perform CRUD operations with a modern React frontend and Express/Bun backend.

---

## 1. Technology Stack

- **Frontend:** React 19, Vite, JavaScript / TypeScript, Tailwind CSS, Axios, React Router 7, Lucide Icons
- **Backend:** Express.js, Node.js / Bun Runtime, Mongoose ODM, CORS, Dotenv
- **Database:** MongoDB (with fallback in-memory store for instant preview)
- **Package Manager & Runtime:** Bun (`bun install`, `bun add`, `bun run dev`)

---

## 2. Main Features

1. **Dashboard:**
   - Real-time statistics for Total Students and Total Departments
   - Academic batch indicators
   - Department-wise student distribution counters
   - Quick Add Student CTA
   - Recently added students table with direct view actions
2. **Student List & Management:**
   - Full student directory with Student ID, Name, Email, Phone, Department, Year, Section, and Actions
   - Live Search by Student ID, Student Full Name, or Email
   - Filter by Department (Computer Science, IT, Electronics, Electrical, Mechanical, Civil)
   - Filter by Academic Year (1st Year, 2nd Year, 3rd Year, 4th Year)
3. **Add Student:**
   - Form with input validation for Student ID, Name, DOB, Gender, Email, Phone, Address, Department, Year, Section
   - Prevention of duplicate Student IDs
   - Clear field-level error messages and instant redirection upon creation
4. **View Student Details:**
   - Dedicated profile card with all personal, academic, and registration audit timestamps
5. **Edit Student:**
   - Pre-populated form to update student records with validation
6. **Delete Student:**
   - Confirmation dialog preventing accidental deletions
7. **Demo Data Management:**
   - Instant "Reset Demo Data" option to reload realistic sample students across all departments

---

## 3. Project Directory Structure

```
├── backend/
│   ├── controllers/
│   │   └── studentController.ts     # CRUD, Search, Filter & Metrics Logic
│   ├── data/
│   │   └── sampleStudents.ts        # Sample student records
│   ├── middleware/
│   │   └── errorHandler.ts          # Central error handling
│   ├── models/
│   │   └── Student.ts               # Mongoose Database Schema
│   └── routes/
│       ├── studentRoutes.ts         # /api/students endpoints
│       └── dashboardRoutes.ts       # /api/dashboard endpoints
├── src/
│   ├── components/
│   │   ├── DashboardCard.tsx        # Metric statistics card
│   │   ├── DeleteModal.tsx          # Delete confirmation modal
│   │   ├── Navbar.tsx               # Header navigation & quick actions
│   │   ├── Sidebar.tsx              # Side navigation menu
│   │   ├── StudentForm.tsx          # Reusable Add/Edit form
│   │   └── StudentTable.tsx         # Responsive student table
│   ├── pages/
│   │   ├── AddStudent.tsx           # Add student page
│   │   ├── Dashboard.tsx            # Analytics dashboard
│   │   ├── EditStudent.tsx          # Edit student page
│   │   ├── StudentDetails.tsx       # View profile details
│   │   └── Students.tsx             # Student directory, search & filter
│   ├── services/
│   │   └── api.ts                   # Axios API service client
│   ├── types.ts                     # TypeScript interfaces
│   ├── App.tsx                      # Root application & routing
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Tailwind CSS
├── server.ts                        # Express server entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 4. Database Schema (Mongoose)

```typescript
const studentSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, default: null },
    gender: { type: String, enum: ['Male', 'Female', 'Other', 'Prefer not to say', ''], default: '' },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, default: '', trim: true },
    department: {
      type: String,
      required: true,
      enum: ['Computer Science', 'Information Technology', 'Electronics', 'Electrical', 'Mechanical', 'Civil'],
    },
    year: {
      type: String,
      required: true,
      enum: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
    },
    section: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);
```

---

## 5. REST API Documentation

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/students` | Get all students (supports `?search=`, `?department=`, `?year=`) |
| `GET` | `/api/students/:id` | Get single student by ID or StudentID |
| `POST` | `/api/students` | Create a new student record |
| `PUT` | `/api/students/:id` | Update an existing student |
| `DELETE` | `/api/students/:id` | Delete a student record |
| `GET` | `/api/dashboard` | Get total counts, department breakdown, and recent students |
| `POST` | `/api/students/seed/reset`| Reset database with default 6 sample students |
| `GET` | `/api/health` | Check API and database connectivity status |

---

## 6. Installation & Running with Bun

### Prerequisites
- [Bun](https://bun.sh) installed (`curl -fsSL https://bun.sh/install | bash` or `brew install bun`)
- MongoDB (optional, runs in resilient zero-config mode automatically if MongoDB is not running locally)

### Step 1: Clone or Open Project
```bash
git clone <repository_url>
cd student-management-system
```

### Step 2: Install Dependencies with Bun
```bash
bun install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the project root:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/student_management
```

### Step 4: Run the Application
```bash
bun run dev
```

The application will be live at `http://localhost:3000`.

### Step 5: Build for Production
```bash
bun run build
bun run start
```
