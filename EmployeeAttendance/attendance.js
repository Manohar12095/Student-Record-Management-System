const path = require("path");
const {
  readJsonArray,
  writeJsonArray,
  getEmployeeById,
  registerEmployee,
  getAllEmployees,
} = require("./employee");

const ATTENDANCE_FILE = path.join(__dirname, "data", "attendance.json");

/**
 * Normalize attendance status to "Present" or "Absent".
 * @param {string} status
 * @returns {"Present" | "Absent" | null}
 */
function normalizeStatus(status) {
  const normalized = String(status || "").trim().toLowerCase();
  if (normalized === "present" || normalized === "p") return "Present";
  if (normalized === "absent" || normalized === "a") return "Absent";
  return null;
}

/**
 * Mark attendance for an employee on a specific date.
 * Automatically registers the employee if not already in employees.json.
 */
async function markAttendance({ employeeId, employeeName, date, status }) {
  const empId = String(employeeId || "").trim();
  const empNameInput = String(employeeName || "").trim();
  const attDate = String(date || "").trim();
  const normalizedStatus = normalizeStatus(status);

  if (!empId || !attDate || !normalizedStatus) {
    return {
      success: false,
      message: "Valid Employee ID, Date, and Attendance (Present/Absent) are required.",
    };
  }

  let employee = await getEmployeeById(empId);
  if (!employee) {
    if (!empNameInput) {
      return {
        success: false,
        message: `Employee with ID ${empId} not found. Please provide Employee Name or register first.`,
      };
    }
    const regResult = await registerEmployee({ id: empId, name: empNameInput });
    if (!regResult.success) {
      return regResult;
    }
    employee = regResult.employee;
  }

  const records = await readJsonArray(ATTENDANCE_FILE);
  const existingIndex = records.findIndex(
    (r) => String(r.employeeId) === empId && r.date === attDate
  );

  const record = {
    employeeId: employee.id,
    employeeName: employee.name,
    date: attDate,
    status: normalizedStatus,
  };

  if (existingIndex !== -1) {
    records[existingIndex] = record;
  } else {
    records.push(record);
  }

  await writeJsonArray(ATTENDANCE_FILE, records);
  return { success: true, message: "Attendance marked successfully!", record };
}

/**
 * Calculate summary counts for a list of attendance records.
 */
function calculateSummary(records) {
  const totalDays = records.length;
  const presentDays = records.filter((r) => r.status === "Present").length;
  const absentDays = records.filter((r) => r.status === "Absent").length;
  const attendancePercentage =
    totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  return {
    totalDays,
    presentDays,
    absentDays,
    attendancePercentage,
  };
}

/**
 * Get attendance records and summary for a particular employee.
 */
async function getAttendanceByEmployee(employeeId) {
  const empId = String(employeeId || "").trim();
  const employee = await getEmployeeById(empId);
  const allRecords = await readJsonArray(ATTENDANCE_FILE);
  const records = allRecords.filter((r) => String(r.employeeId) === empId);

  if (!employee && records.length === 0) {
    return null;
  }

  const resolvedEmployee = employee || {
    id: empId,
    name: records[0].employeeName || "Unknown",
  };

  return {
    employee: resolvedEmployee,
    records,
    summary: calculateSummary(records),
  };
}

/**
 * Get attendance summaries for all employees.
 */
async function getAllAttendanceSummaries() {
  const employees = await getAllEmployees();
  const allRecords = await readJsonArray(ATTENDANCE_FILE);

  const ids = new Set([
    ...employees.map((e) => String(e.id)),
    ...allRecords.map((r) => String(r.employeeId)),
  ]);

  const summaries = [];
  for (const id of ids) {
    const data = await getAttendanceByEmployee(id);
    if (data) {
      summaries.push(data);
    }
  }
  return summaries;
}

module.exports = {
  ATTENDANCE_FILE,
  markAttendance,
  getAttendanceByEmployee,
  getAllAttendanceSummaries,
  calculateSummary,
};
