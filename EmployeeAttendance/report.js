const fs = require("fs").promises;
const path = require("path");
const { getAttendanceByEmployee, getAllAttendanceSummaries } = require("./attendance");

const REPORT_FILE = path.join(__dirname, "reports", "attendance-report.txt");

/**
 * Format a single employee's attendance summary report.
 */
function formatEmployeeReport({ employee, summary }) {
  return [
    "===== ATTENDANCE REPORT =====",
    "",
    `Employee ID   : ${employee.id}`,
    `Employee Name : ${employee.name}`,
    `Total Days    : ${summary.totalDays}`,
    `Present Days  : ${summary.presentDays}`,
    `Absent Days   : ${summary.absentDays}`,
    `Attendance %  : ${summary.attendancePercentage}%`,
  ].join("\n");
}

/**
 * Generate an attendance report for one employee (or all employees when targetId is "all")
 * and save it to reports/attendance-report.txt.
 */
async function generateAttendanceReport(targetId) {
  const id = String(targetId || "").trim();
  if (!id) {
    return { success: false, message: "Employee ID is required." };
  }

  let reportText = "";

  if (id.toLowerCase() === "all") {
    const summaries = await getAllAttendanceSummaries();
    if (summaries.length === 0) {
      return { success: false, message: "No employee or attendance records found." };
    }
    reportText = summaries.map(formatEmployeeReport).join("\n\n");
  } else {
    const data = await getAttendanceByEmployee(id);
    if (!data) {
      return { success: false, message: `No records found for Employee ID ${id}.` };
    }
    reportText = formatEmployeeReport(data);
  }

  await fs.mkdir(path.dirname(REPORT_FILE), { recursive: true });
  await fs.writeFile(REPORT_FILE, reportText + "\n", "utf8");

  return {
    success: true,
    message: "Report generated successfully!",
    reportText,
    reportPath: REPORT_FILE,
  };
}

module.exports = {
  REPORT_FILE,
  formatEmployeeReport,
  generateAttendanceReport,
};
