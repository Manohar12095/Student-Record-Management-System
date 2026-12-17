# Student Record Management System & Employee Attendance System

A complete Node.js + Web repository containing:

1. **`StudentManagement/`** — Node.js CLI application using custom modules (`student.js`, `fileHandler.js`), `fs`, `readline`, and `students.json`.
2. **`EmployeeAttendance/`** — Node.js CLI application using custom modules (`employee.js`, `attendance.js`, `report.js`), `fs`, `path`, `readline`, JSON storage (`data/`), and text report generation (`reports/attendance-report.txt`).
3. **Web Dashboard (Root React + Vite App)** — Vercel-ready web interface for managing Student Records and Employee Attendance in the browser.

## Run the Node.js CLI Projects

### Task 1: Student Management System
```bash
cd StudentManagement
npm start
```

### Task 2: Employee Attendance & Report System
```bash
cd EmployeeAttendance
npm start
```

## Run & Deploy the Web App (Vercel)

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

Configured with `vercel.json` for zero-config Vercel deployment (`vite` framework, `dist` output directory, SPA rewrites).
