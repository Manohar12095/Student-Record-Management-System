import React, { useEffect, useMemo, useState } from "react";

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
  const [notice, setNotice] = useState(null);

  // Student Management State
  const [students, setStudents] = useState(() => loadJson(STUDENTS_KEY, []));
  const [studentForm, setStudentForm] = useState({ id: "", name: "", course: "", email: "" });
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [studentSearch, setStudentSearch] = useState("");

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
  const [reportEmployeeId, setReportEmployeeId] = useState("");

  useEffect(() => {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
  }, [attendance]);

  const showNotice = (type, message) => {
    setNotice({ type, message });
    setTimeout(() => setNotice(null), 3500);
  };

  // --- Student Handlers ---
  const handleStudentSubmit = (e) => {
    e.preventDefault();
    const id = studentForm.id.trim();
    const name = studentForm.name.trim();
    const course = studentForm.course.trim();
    const email = studentForm.email.trim();

    if (!id || !name || !course || !email) {
      showNotice("error", "All student fields are required.");
      return;
    }

    if (editingStudentId) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudentId ? { id: editingStudentId, name, course, email } : s))
      );
      setEditingStudentId(null);
      setStudentForm({ id: "", name: "", course: "", email: "" });
      showNotice("success", "Student updated successfully!");
      return;
    }

    if (students.some((s) => s.id === id)) {
      showNotice("error", `Student with ID ${id} already exists.`);
      return;
    }

    setStudents((prev) => [...prev, { id, name, course, email }]);
    setStudentForm({ id: "", name: "", course: "", email: "" });
    showNotice("success", "Student added successfully!");
  };

  const handleEditStudent = (student) => {
    setEditingStudentId(student.id);
    setStudentForm(student);
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudentId === id) {
      setEditingStudentId(null);
      setStudentForm({ id: "", name: "", course: "", email: "" });
    }
    showNotice("success", "Student deleted successfully!");
  };

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.id.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q)
    );
  }, [students, studentSearch]);

  // --- Employee & Attendance Handlers ---
  const handleRegisterEmployee = (e) => {
    e.preventDefault();
    const id = empForm.id.trim();
    const name = empForm.name.trim();
    const department = empForm.department.trim();

    if (!id || !name) {
      showNotice("error", "Employee ID and Name are required.");
      return;
    }
    if (employees.some((emp) => emp.id === id)) {
      showNotice("error", `Employee ID ${id} is already registered.`);
      return;
    }

    setEmployees((prev) => [...prev, { id, name, department }]);
    setEmpForm({ id: "", name: "", department: "" });
    showNotice("success", "Employee registered successfully!");
  };

  const handleMarkAttendance = (e) => {
    e.preventDefault();
    const employeeId = attForm.employeeId.trim();
    const employeeNameInput = attForm.employeeName.trim();
    const date = attForm.date.trim();
    const status = attForm.status;

    if (!employeeId || !date) {
      showNotice("error", "Employee ID and Date are required.");
      return;
    }

    let emp = employees.find((item) => item.id === employeeId);
    if (!emp) {
      if (!employeeNameInput) {
        showNotice("error", "Provide Employee Name or register the employee first.");
        return;
      }
      emp = { id: employeeId, name: employeeNameInput, department: "" };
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
      return [...prev, record];
    });

    showNotice("success", "Attendance marked successfully!");
  };

  const generatedReport = useMemo(() => {
    const target = reportEmployeeId.trim();
    if (!target) return "";

    const targetEmployees =
      target.toLowerCase() === "all"
        ? employees
        : employees.filter((e) => e.id === target);

    if (targetEmployees.length === 0) {
      return `No records found for Employee ID "${target}".`;
    }

    return targetEmployees
      .map((emp) => {
        const recs = attendance.filter((r) => r.employeeId === emp.id);
        const total = recs.length;
        const present = recs.filter((r) => r.status === "Present").length;
        const absent = recs.filter((r) => r.status === "Absent").length;
        const pct = total > 0 ? Math.round((present / total) * 100) : 0;

        return [
          "===== ATTENDANCE REPORT =====",
          "",
          `Employee ID   : ${emp.id}`,
          `Employee Name : ${emp.name}`,
          `Total Days    : ${total}`,
          `Present Days  : ${present}`,
          `Absent Days   : ${absent}`,
          `Attendance %  : ${pct}%`,
        ].join("\n");
      })
      .join("\n\n");
  }, [reportEmployeeId, employees, attendance]);

  return (
    <div className="app-shell">
      <header className="header">
        <div>
          <h1>Student & Employee Management Suite</h1>
          <p>
            Web dashboard for Student Record Management &amp; Employee Attendance (paired with Node.js CLI projects)
          </p>
        </div>

        <nav className="tabs" aria-label="System modules">
          <button
            type="button"
            className={`tab-btn ${activeTab === "students" ? "active" : ""}`}
            onClick={() => setActiveTab("students")}
          >
            <GraduationCap size={17} />
            Student Records
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "attendance" ? "active" : ""}`}
            onClick={() => setActiveTab("attendance")}
          >
            <UserCheck size={17} />
            Employee Attendance
          </button>
        </nav>
      </header>

      {notice && (
        <div className={`alert ${notice.type === "success" ? "alert-success" : "alert-error"}`}>
          {notice.message}
        </div>
      )}

      {activeTab === "students" ? (
        <>
          <div className="grid-2">
            <section className="card">
              <h2>
                <UserPlus size={18} />
                {editingStudentId ? `Update Student (${editingStudentId})` : "Add New Student"}
              </h2>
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
              <h2>
                <Users size={18} />
                Student Directory ({students.length})
              </h2>
              <div className="toolbar">
                <div className="search-box">
                  <Search size={15} className="search-icon" />
                  <input
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search by ID, Name, or Course..."
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    downloadTextFile(
                      "students.json",
                      JSON.stringify(students, null, 2),
                      "application/json"
                    )
                  }
                >
                  <Download size={15} />
                  Export JSON
                </button>
              </div>

              {filteredStudents.length === 0 ? (
                <div className="empty-state">No student records found.</div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((stu) => (
                        <tr key={stu.id}>
                          <td>{stu.id}</td>
                          <td>{stu.name}</td>
                          <td>{stu.course}</td>
                          <td>{stu.email}</td>
                          <td>
                            <div className="btn-row">
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => handleEditStudent(stu)}
                                title="Edit"
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => handleDeleteStudent(stu.id)}
                                title="Delete"
                              >
                                <Trash2 size={14} />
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
        </>
      ) : (
        <>
          <div className="grid-2">
            <section className="card">
              <h2>
                <UserPlus size={18} />
                Register Employee
              </h2>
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
              <h2>
                <UserCheck size={18} />
                Mark Attendance
              </h2>
              <form className="form-grid" onSubmit={handleMarkAttendance}>
                <div className="field">
                  <label htmlFor="att-id">Employee ID</label>
                  <input
                    id="att-id"
                    value={attForm.employeeId}
                    onChange={(e) => setAttForm({ ...attForm, employeeId: e.target.value })}
                    placeholder="e.g. 101"
                  />
                </div>
                <div className="field">
                  <label htmlFor="att-name">Employee Name (if not yet registered)</label>
                  <input
                    id="att-name"
                    value={attForm.employeeName}
                    onChange={(e) => setAttForm({ ...attForm, employeeName: e.target.value })}
                    placeholder="e.g. Arun"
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

          <div className="grid-2">
            <section className="card">
              <h2>
                <Users size={18} />
                Attendance Log ({attendance.length})
              </h2>
              {attendance.length === 0 ? (
                <div className="empty-state">No attendance records yet.</div>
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
                      {attendance.map((rec, idx) => (
                        <tr key={`${rec.employeeId}-${rec.date}-${idx}`}>
                          <td>{rec.employeeId}</td>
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
              <h2>
                <FileText size={18} />
                Attendance Report Generator
              </h2>
              <div className="toolbar">
                <div className="search-box">
                  <Search size={15} className="search-icon" />
                  <input
                    value={reportEmployeeId}
                    onChange={(e) => setReportEmployeeId(e.target.value)}
                    placeholder="Enter Employee ID or 'all'"
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={!generatedReport}
                  onClick={() => downloadTextFile("attendance-report.txt", generatedReport + "\n")}
                >
                  <Download size={15} />
                  Download .txt
                </button>
              </div>
              <div className="report-box">
                {generatedReport || "Enter an Employee ID (or 'all') above to preview the report."}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
