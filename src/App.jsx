import React, { useEffect, useMemo, useRef, useState } from "react";

const Icon = ({ size = 16, className = "", children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Download = (p) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);
const Upload = (p) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </Icon>
);
const Copy = (p) => (
  <Icon {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Icon>
);
const Sparkles = (p) => (
  <Icon {...p}>
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
  </Icon>
);
const FileText = (p) => (
  <Icon {...p}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </Icon>
);
const GraduationCap = (p) => (
  <Icon {...p}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </Icon>
);
const Pencil = (p) => (
  <Icon {...p}>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
  </Icon>
);
const Search = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Icon>
);
const Trash2 = (p) => (
  <Icon {...p}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </Icon>
);
const UserCheck = (p) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <polyline points="16 11 18 13 22 9" />
  </Icon>
);
const UserPlus = (p) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="19" y1="8" x2="19" y2="14" />
    <line x1="22" y1="11" x2="16" y2="11" />
  </Icon>
);
const Users = (p) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

const STUDENTS_KEY = "srms_students_v1";
const EMPLOYEES_KEY = "srms_employees_v1";
const ATTENDANCE_KEY = "srms_attendance_v1";

const SAMPLE_STUDENTS = [
  { id: "101", name: "Mano", course: "Python Full Stack", email: "manoharorignal@gmail.com" },
  { id: "102", name: "Aarav", course: "Node.js Backend", email: "aarav.dev@example.com" },
  { id: "103", name: "Priya", course: "React & UI Systems", email: "priya.ui@example.com" },
  { id: "104", name: "Karthik", course: "Python Full Stack", email: "karthik@example.com" },
];

const SAMPLE_EMPLOYEES = [
  { id: "101", name: "Arun", department: "Engineering" },
  { id: "102", name: "Mano", department: "Product & Tech" },
  { id: "103", name: "Divya", department: "Design" },
];

const SAMPLE_ATTENDANCE = [
  { employeeId: "101", employeeName: "Arun", date: "2026-12-14", status: "Present" },
  { employeeId: "101", employeeName: "Arun", date: "2026-12-15", status: "Present" },
  { employeeId: "101", employeeName: "Arun", date: "2026-12-16", status: "Present" },
  { employeeId: "101", employeeName: "Arun", date: "2026-12-17", status: "Absent" },
  { employeeId: "102", employeeName: "Mano", date: "2026-12-15", status: "Present" },
  { employeeId: "102", employeeName: "Mano", date: "2026-12-16", status: "Present" },
  { employeeId: "102", employeeName: "Mano", date: "2026-12-17", status: "Present" },
  { employeeId: "103", employeeName: "Divya", date: "2026-12-16", status: "Absent" },
  { employeeId: "103", employeeName: "Divya", date: "2026-12-17", status: "Present" },
];

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function downloadTextFile(filename, content, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activeTab, setActiveTab] = useState("students");
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const fileInputRef = useRef(null);

  // Student Management State
  const [students, setStudents] = useState(() => loadJson(STUDENTS_KEY, []));
  const [studentForm, setStudentForm] = useState({ id: "", name: "", course: "", email: "" });
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [studentSearch, setStudentSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [studentSort, setStudentSort] = useState("id");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Employee Attendance State
  const [employees, setEmployees] = useState(() => loadJson(EMPLOYEES_KEY, []));
  const [attendance, setAttendance] = useState(() => loadJson(ATTENDANCE_KEY, []));
  const [empForm, setEmpForm] = useState({ id: "", name: "", department: "" });
  const [attForm, setAttForm] = useState({
    employeeId: "",
    employeeName: "",
    date: new Date().toISOString().slice(0, 10),
    status: "Present",
  });
  const [attFilter, setAttFilter] = useState("All");
  const [reportEmployeeId, setReportEmployeeId] = useState("all");

  useEffect(() => {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
  }, [attendance]);

  const showToast = (type, message) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), type, message });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };

  // --- Global Quick Actions ---
  const handleLoadSampleData = () => {
    setStudents(SAMPLE_STUDENTS);
    setEmployees(SAMPLE_EMPLOYEES);
    setAttendance(SAMPLE_ATTENDANCE);
    setReportEmployeeId("all");
    showToast("success", "Sample student & attendance data loaded!");
  };

  const handleClearAll = () => {
    setStudents([]);
    setEmployees([]);
    setAttendance([]);
    setEditingStudentId(null);
    setStudentForm({ id: "", name: "", course: "", email: "" });
    showToast("success", "All local records cleared.");
  };

  // --- KPI Computations ---
  const uniqueCourses = useMemo(() => {
    const set = new Set(students.map((s) => s.course).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [students]);

  const overallAttendancePct = useMemo(() => {
    if (attendance.length === 0) return 0;
    const present = attendance.filter((a) => a.status === "Present").length;
    return Math.round((present / attendance.length) * 100);
  }, [attendance]);

  const gaugeRadius = 21;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset =
    gaugeCircumference - (overallAttendancePct / 100) * gaugeCircumference;

  // --- Student Handlers ---
  const handleStudentSubmit = (e) => {
    e.preventDefault();
    const id = studentForm.id.trim();
    const name = studentForm.name.trim();
    const course = studentForm.course.trim();
    const email = studentForm.email.trim();

    if (!id || !name || !course || !email) {
      showToast("error", "All student fields are required.");
      return;
    }

    if (editingStudentId) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudentId ? { id: editingStudentId, name, course, email } : s))
      );
      setEditingStudentId(null);
      setStudentForm({ id: "", name: "", course: "", email: "" });
      showToast("success", "Student updated successfully!");
      return;
    }

    if (students.some((s) => s.id === id)) {
      showToast("error", `Student with ID ${id} already exists.`);
      return;
    }

    setStudents((prev) => [...prev, { id, name, course, email }]);
    setStudentForm({ id: "", name: "", course: "", email: "" });
    showToast("success", "Student added successfully!");
  };

  const handleEditStudent = (student) => {
    setEditingStudentId(student.id);
    setStudentForm(student);
    setSelectedStudent(null);
  };

  const executeDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudentId === id) {
      setEditingStudentId(null);
      setStudentForm({ id: "", name: "", course: "", email: "" });
    }
    setConfirmDelete(null);
    setSelectedStudent(null);
    showToast("success", "Student deleted successfully!");
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error("Invalid JSON array");
        const valid = parsed.filter((s) => s && s.id && s.name && s.course && s.email);
        setStudents(valid);
        showToast("success", `Imported ${valid.length} student record(s).`);
      } catch {
        showToast("error", "Invalid students.json format.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return students
      .filter((s) => (courseFilter === "All" ? true : s.course === courseFilter))
      .filter(
        (s) =>
          !q ||
          s.id.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q) ||
          s.course.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q)
      )
      .sort((a, b) => String(a[studentSort]).localeCompare(String(b[studentSort]), undefined, { numeric: true }));
  }, [students, studentSearch, courseFilter, studentSort]);

  // --- Employee & Attendance Handlers ---
  const handleRegisterEmployee = (e) => {
    e.preventDefault();
    const id = empForm.id.trim();
    const name = empForm.name.trim();
    const department = empForm.department.trim();

    if (!id || !name) {
      showToast("error", "Employee ID and Name are required.");
      return;
    }
    if (employees.some((emp) => emp.id === id)) {
      showToast("error", `Employee ID ${id} is already registered.`);
      return;
    }

    setEmployees((prev) => [...prev, { id, name, department }]);
    setEmpForm({ id: "", name: "", department: "" });
    showToast("success", "Employee registered successfully!");
  };

  const markAttendanceRecord = ({ employeeId, employeeName, date, status }) => {
    let emp = employees.find((item) => item.id === employeeId);
    if (!emp) {
      if (!employeeName) {
        showToast("error", "Provide Employee Name or register the employee first.");
        return;
      }
      emp = { id: employeeId, name: employeeName, department: "" };
      setEmployees((prev) => [...prev, emp]);
    }

    setAttendance((prev) => {
      const idx = prev.findIndex((r) => r.employeeId === employeeId && r.date === date);
      const record = { employeeId: emp.id, employeeName: emp.name, date, status };
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = record;
        return copy;
      }
      return [record, ...prev];
    });

    showToast("success", `${emp.name} marked ${status} on ${date}.`);
  };

  const handleMarkAttendance = (e) => {
    e.preventDefault();
    const employeeId = attForm.employeeId.trim();
    const employeeName = attForm.employeeName.trim();
    const date = attForm.date.trim();
    if (!employeeId || !date) {
      showToast("error", "Employee ID and Date are required.");
      return;
    }
    markAttendanceRecord({ employeeId, employeeName, date, status: attForm.status });
  };

  const employeeStats = useMemo(() => {
    return employees.map((emp) => {
      const recs = attendance.filter((r) => r.employeeId === emp.id);
      const total = recs.length;
      const present = recs.filter((r) => r.status === "Present").length;
      const absent = recs.filter((r) => r.status === "Absent").length;
      const pct = total > 0 ? Math.round((present / total) * 100) : 0;
      return { ...emp, total, present, absent, pct };
    });
  }, [employees, attendance]);

  const filteredAttendance = useMemo(() => {
    if (attFilter === "All") return attendance;
    return attendance.filter((r) => r.status === attFilter);
  }, [attendance, attFilter]);

  const generatedReport = useMemo(() => {
    const target = reportEmployeeId.trim();
    if (!target) return "";

    const targetEmployees =
      target.toLowerCase() === "all"
        ? employeeStats
        : employeeStats.filter((e) => e.id === target);

    if (targetEmployees.length === 0) {
      return `No records found for Employee ID "${target}".`;
    }

    return targetEmployees
      .map((emp) =>
        [
          "===== ATTENDANCE REPORT =====",
          "",
          `Employee ID   : ${emp.id}`,
          `Employee Name : ${emp.name}`,
          `Total Days    : ${emp.total}`,
          `Present Days  : ${emp.present}`,
          `Absent Days   : ${emp.absent}`,
          `Attendance %  : ${emp.pct}%`,
        ].join("\n")
      )
      .join("\n\n");
  }, [reportEmployeeId, employeeStats]);

  const handleCopyReport = async () => {
    if (!generatedReport) return;
    try {
      await navigator.clipboard.writeText(generatedReport);
      showToast("success", "Report copied to clipboard!");
    } catch {
      showToast("error", "Clipboard access unavailable.");
    }
  };

  return (
    <>
      <div className="bg-canvas" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {toast && (
        <div className="toast-container">
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            {toast.message}
            <div className="toast-bar" />
          </div>
        </div>
      )}

      <div className="app-shell">
        <header className="header">
          <div className="brand-wrap">
            <div className="brand-icon">
              <GraduationCap size={22} />
            </div>
            <div>
              <h1>Student &amp; Employee Management Suite</h1>
              <p>Interactive Dashboard &bull; Node.js CLI Companion</p>
            </div>
          </div>

          <div className="header-actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleLoadSampleData}>
              <Sparkles size={14} />
              Load Demo Data
            </button>
            <button type="button" className="btn btn-danger btn-sm" onClick={handleClearAll}>
              <Trash2 size={14} />
              Clear
            </button>
            <nav className="tabs" aria-label="System modules">
              <button
                type="button"
                className={`tab-btn ${activeTab === "students" ? "active" : ""}`}
                onClick={() => setActiveTab("students")}
              >
                <GraduationCap size={16} />
                Students
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "attendance" ? "active" : ""}`}
                onClick={() => setActiveTab("attendance")}
              >
                <UserCheck size={16} />
                Attendance
              </button>
            </nav>
          </div>
        </header>

        {/* Interactive KPI Cards */}
        <section className="kpi-grid" aria-label="Summary metrics">
          <div className="kpi-card" onClick={() => setActiveTab("students")}>
            <div>
              <div className="kpi-label">Total Students</div>
              <div className="kpi-value">{students.length}</div>
              <div className="kpi-sub">{Math.max(0, uniqueCourses.length - 1)} active course(s)</div>
            </div>
            <div className="kpi-icon">
              <GraduationCap size={22} />
            </div>
          </div>

          <div className="kpi-card" onClick={() => setActiveTab("attendance")}>
            <div>
              <div className="kpi-label">Employees</div>
              <div className="kpi-value">{employees.length}</div>
              <div className="kpi-sub">{attendance.length} attendance log(s)</div>
            </div>
            <div className="kpi-icon" style={{ background: "rgba(139,92,246,0.16)", color: "#c4b5fd" }}>
              <Users size={22} />
            </div>
          </div>

          <div className="kpi-card" onClick={() => setActiveTab("attendance")}>
            <div>
              <div className="kpi-label">Overall Attendance</div>
              <div className="kpi-value">{overallAttendancePct}%</div>
              <div className="kpi-sub">
                {attendance.filter((a) => a.status === "Present").length} present / {attendance.length} total
              </div>
            </div>
            <div className="gauge-wrap">
              <svg width="54" height="54">
                <circle
                  cx="27"
                  cy="27"
                  r={gaugeRadius}
                  fill="none"
                  stroke="rgba(148,163,184,0.2)"
                  strokeWidth="5"
                />
                <circle
                  cx="27"
                  cy="27"
                  r={gaugeRadius}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  strokeDashoffset={gaugeOffset}
                  style={{ transition: "stroke-dashoffset 0.5s ease" }}
                />
              </svg>
              <span className="gauge-text">{overallAttendancePct}%</span>
            </div>
          </div>
        </section>

        {activeTab === "students" ? (
          <div className="grid-2">
            <section className="card">
              <div className="card-header">
                <h2>
                  <UserPlus size={18} />
                  {editingStudentId ? `Update Student (${editingStudentId})` : "Add New Student"}
                </h2>
              </div>
              <form className="form-grid" onSubmit={handleStudentSubmit}>
                <div className="field">
                  <label htmlFor="stu-id">Student ID</label>
                  <input
                    id="stu-id"
                    value={studentForm.id}
                    disabled={Boolean(editingStudentId)}
                    onChange={(e) => setStudentForm({ ...studentForm, id: e.target.value })}
                    placeholder="e.g. 101"
                  />
                </div>
                <div className="field">
                  <label htmlFor="stu-name">Student Name</label>
                  <input
                    id="stu-name"
                    value={studentForm.name}
                    onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                    placeholder="e.g. Mano"
                  />
                </div>
                <div className="field">
                  <label htmlFor="stu-course">Course</label>
                  <input
                    id="stu-course"
                    value={studentForm.course}
                    onChange={(e) => setStudentForm({ ...studentForm, course: e.target.value })}
                    placeholder="e.g. Python Full Stack"
                  />
                </div>
                <div className="field">
                  <label htmlFor="stu-email">Email</label>
                  <input
                    id="stu-email"
                    type="email"
                    value={studentForm.email}
                    onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                    placeholder="e.g. student@example.com"
                  />
                </div>
                <div className="btn-row">
                  <button type="submit" className="btn btn-primary">
                    {editingStudentId ? "Save Changes" : "Add Student"}
                  </button>
                  {editingStudentId && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setEditingStudentId(null);
                        setStudentForm({ id: "", name: "", course: "", email: "" });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="card">
              <div className="card-header">
                <h2>
                  <Users size={18} />
                  Student Directory ({filteredStudents.length})
                </h2>
                <div className="btn-row">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    style={{ display: "none" }}
                    onChange={handleImportJson}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={14} />
                    Import
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      downloadTextFile(
                        "students.json",
                        JSON.stringify(students, null, 2),
                        "application/json"
                      )
                    }
                  >
                    <Download size={14} />
                    Export
                  </button>
                </div>
              </div>

              <div className="toolbar">
                <div className="search-box">
                  <Search size={15} className="search-icon" />
                  <input
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search ID, Name, Course, Email..."
                  />
                </div>
                <select
                  aria-label="Sort students"
                  value={studentSort}
                  onChange={(e) => setStudentSort(e.target.value)}
                  style={{
                    padding: "0.5rem 0.65rem",
                    borderRadius: "0.55rem",
                    border: "1px solid var(--border)",
                    background: "var(--surface-alt)",
                    color: "var(--text)",
                    fontSize: "0.84rem",
                  }}
                >
                  <option value="id">Sort: ID</option>
                  <option value="name">Sort: Name</option>
                  <option value="course">Sort: Course</option>
                </select>
              </div>

              {uniqueCourses.length > 1 && (
                <div className="pill-row">
                  {uniqueCourses.map((course) => (
                    <button
                      key={course}
                      type="button"
                      className={`pill ${courseFilter === course ? "active" : ""}`}
                      onClick={() => setCourseFilter(course)}
                    >
                      {course}
                    </button>
                  ))}
                </div>
              )}

              {filteredStudents.length === 0 ? (
                <div className="empty-state">
                  No student records found. Add a student or click <strong>Load Demo Data</strong>.
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((stu, idx) => (
                        <tr
                          key={stu.id}
                          className="clickable-row"
                          style={{ animationDelay: `${idx * 35}ms` }}
                          onClick={() => setSelectedStudent(stu)}
                        >
                          <td>#{stu.id}</td>
                          <td>
                            <strong>{stu.name}</strong>
                            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{stu.email}</div>
                          </td>
                          <td>
                            <span className="badge badge-course">{stu.course}</span>
                          </td>
                          <td onClick={(e) => e.stopPropagation()}>
                            <div className="btn-row">
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => handleEditStudent(stu)}
                                title="Edit"
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => setConfirmDelete(stu)}
                                title="Delete"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        ) : (
          <>
            <div className="grid-2">
              <section className="card">
                <div className="card-header">
                  <h2>
                    <UserPlus size={18} />
                    Register Employee
                  </h2>
                </div>
                <form className="form-grid" onSubmit={handleRegisterEmployee}>
                  <div className="field">
                    <label htmlFor="emp-id">Employee ID</label>
                    <input
                      id="emp-id"
                      value={empForm.id}
                      onChange={(e) => setEmpForm({ ...empForm, id: e.target.value })}
                      placeholder="e.g. 101"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="emp-name">Employee Name</label>
                    <input
                      id="emp-name"
                      value={empForm.name}
                      onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })}
                      placeholder="e.g. Arun"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="emp-dept">Department (optional)</label>
                    <input
                      id="emp-dept"
                      value={empForm.department}
                      onChange={(e) => setEmpForm({ ...empForm, department: e.target.value })}
                      placeholder="e.g. Engineering"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Register Employee
                  </button>
                </form>
              </section>

              <section className="card">
                <div className="card-header">
                  <h2>
                    <UserCheck size={18} />
                    Mark Attendance
                  </h2>
                </div>
                <form className="form-grid" onSubmit={handleMarkAttendance}>
                  <div className="field">
                    <label htmlFor="att-id">Employee ID</label>
                    <input
                      id="att-id"
                      value={attForm.employeeId}
                      onChange={(e) => {
                        const val = e.target.value;
                        const match = employees.find((emp) => emp.id === val.trim());
                        setAttForm({
                          ...attForm,
                          employeeId: val,
                          employeeName: match ? match.name : attForm.employeeName,
                        });
                      }}
                      placeholder="e.g. 101"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="att-name">Employee Name</label>
                    <input
                      id="att-name"
                      value={attForm.employeeName}
                      onChange={(e) => setAttForm({ ...attForm, employeeName: e.target.value })}
                      placeholder="Auto-fills for registered IDs"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="att-date">Date</label>
                    <input
                      id="att-date"
                      type="date"
                      value={attForm.date}
                      onChange={(e) => setAttForm({ ...attForm, date: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="att-status">Attendance</label>
                    <select
                      id="att-status"
                      value={attForm.status}
                      onChange={(e) => setAttForm({ ...attForm, status: e.target.value })}
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Mark Attendance
                  </button>
                </form>
              </section>
            </div>

            {/* Quick-Mark Employee Roster */}
            <section className="card" style={{ marginBottom: "1.25rem" }}>
              <div className="card-header">
                <h2>
                  <Users size={18} />
                  Employee Roster &amp; Quick Attendance ({employeeStats.length})
                </h2>
              </div>
              {employeeStats.length === 0 ? (
                <div className="empty-state">
                  No employees registered yet. Register one above or click <strong>Load Demo Data</strong>.
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Employee</th>
                        <th>Attendance Rate</th>
                        <th>Quick Mark ({attForm.date})</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employeeStats.map((emp) => (
                        <tr key={emp.id}>
                          <td>#{emp.id}</td>
                          <td>
                            <strong>{emp.name}</strong>
                            {emp.department && (
                              <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{emp.department}</div>
                            )}
                          </td>
                          <td style={{ minWidth: "160px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem" }}>
                              <span>
                                {emp.present}/{emp.total} days
                              </span>
                              <strong>{emp.pct}%</strong>
                            </div>
                            <div className="progress-track">
                              <div className="progress-fill" style={{ width: `${emp.pct}%` }} />
                            </div>
                          </td>
                          <td>
                            <div className="btn-row">
                              <button
                                type="button"
                                className="btn btn-success btn-sm"
                                onClick={() =>
                                  markAttendanceRecord({
                                    employeeId: emp.id,
                                    employeeName: emp.name,
                                    date: attForm.date,
                                    status: "Present",
                                  })
                                }
                              >
                                Present
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                  markAttendanceRecord({
                                    employeeId: emp.id,
                                    employeeName: emp.name,
                                    date: attForm.date,
                                    status: "Absent",
                                  })
                                }
                              >
                                Absent
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <div className="grid-2">
              <section className="card">
                <div className="card-header">
                  <h2>
                    <Users size={18} />
                    Attendance Log ({filteredAttendance.length})
                  </h2>
                  <div className="pill-row" style={{ marginBottom: 0 }}>
                    {["All", "Present", "Absent"].map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`pill ${attFilter === status ? "active" : ""}`}
                        onClick={() => setAttFilter(status)}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
                {filteredAttendance.length === 0 ? (
                  <div className="empty-state">No attendance records match this filter.</div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAttendance.map((rec, idx) => (
                          <tr key={`${rec.employeeId}-${rec.date}-${idx}`}>
                            <td>#{rec.employeeId}</td>
                            <td>{rec.employeeName}</td>
                            <td>{rec.date}</td>
                            <td>
                              <span
                                className={`badge ${
                                  rec.status === "Present" ? "badge-present" : "badge-absent"
                                }`}
                              >
                                {rec.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              <section className="card">
                <div className="card-header">
                  <h2>
                    <FileText size={18} />
                    Attendance Report Generator
                  </h2>
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={!generatedReport}
                      onClick={handleCopyReport}
                    >
                      <Copy size={14} />
                      Copy
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={!generatedReport}
                      onClick={() => downloadTextFile("attendance-report.txt", generatedReport + "\n")}
                    >
                      <Download size={14} />
                      Download .txt
                    </button>
                  </div>
                </div>

                <div className="pill-row">
                  <button
                    type="button"
                    className={`pill ${reportEmployeeId.toLowerCase() === "all" ? "active" : ""}`}
                    onClick={() => setReportEmployeeId("all")}
                  >
                    All Employees
                  </button>
                  {employees.map((emp) => (
                    <button
                      key={emp.id}
                      type="button"
                      className={`pill ${reportEmployeeId === emp.id ? "active" : ""}`}
                      onClick={() => setReportEmployeeId(emp.id)}
                    >
                      {emp.name} (#{emp.id})
                    </button>
                  ))}
                </div>

                <div className="toolbar">
                  <div className="search-box">
                    <Search size={15} className="search-icon" />
                    <input
                      value={reportEmployeeId}
                      onChange={(e) => setReportEmployeeId(e.target.value)}
                      placeholder="Enter Employee ID or 'all'"
                    />
                  </div>
                </div>

                <div className="report-box">
                  {generatedReport || "Enter an Employee ID (or 'all') above to preview the report."}
                </div>
              </section>
            </div>
          </>
        )}
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="modal-backdrop" onClick={() => setSelectedStudent(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Student Record Details</h3>
            <div className="detail-list">
              <div className="detail-row">
                <span>Student ID</span>
                <strong>#{selectedStudent.id}</strong>
              </div>
              <div className="detail-row">
                <span>Full Name</span>
                <strong>{selectedStudent.name}</strong>
              </div>
              <div className="detail-row">
                <span>Course</span>
                <strong>{selectedStudent.course}</strong>
              </div>
              <div className="detail-row">
                <span>Email</span>
                <strong>{selectedStudent.email}</strong>
              </div>
            </div>
            <div className="btn-row" style={{ justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleEditStudent(selectedStudent)}
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setConfirmDelete(selectedStudent)}
              >
                <Trash2 size={14} />
                Delete
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="modal-backdrop" onClick={() => setConfirmDelete(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", margin: "0 0 1.2rem" }}>
              Are you sure you want to delete student <strong>{confirmDelete.name}</strong> (#{confirmDelete.id})?
            </p>
            <div className="btn-row" style={{ justifyContent: "flex-end" }}>
              <button type="button" className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => executeDeleteStudent(confirmDelete.id)}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
