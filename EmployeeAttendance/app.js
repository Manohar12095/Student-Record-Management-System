const readline = require("readline");
const { registerEmployee } = require("./employee");
const { markAttendance, getAttendanceByEmployee } = require("./attendance");
const { generateAttendanceReport } = require("./report");

function createPrompter() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const lineQueue = [];
  let waitingResolver = null;
  let closed = false;

  rl.on("line", (line) => {
    if (waitingResolver) {
      const resolve = waitingResolver;
      waitingResolver = null;
      resolve(line);
    } else {
      lineQueue.push(line);
    }
  });

  rl.on("close", () => {
    closed = true;
    if (waitingResolver) {
      const resolve = waitingResolver;
      waitingResolver = null;
      resolve(null);
    }
  });

  function ask(prompt) {
    process.stdout.write(prompt);
    if (lineQueue.length > 0) {
      return Promise.resolve(lineQueue.shift());
    }
    if (closed) {
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      waitingResolver = resolve;
    });
  }

  return { ask, close: () => rl.close() };
}

const { ask, close } = createPrompter();

function printMenu() {
  console.log("\n===== EMPLOYEE ATTENDANCE SYSTEM =====\n");
  console.log("1. Register Employee");
  console.log("2. Mark Attendance");
  console.log("3. View Attendance");
  console.log("4. Generate Attendance Report");
  console.log("5. Exit\n");
}

async function handleRegisterEmployee() {
  console.log("");
  const id = await ask("Employee ID: ");
  const name = await ask("Employee Name: ");
  const department = await ask("Department (optional): ");

  const result = await registerEmployee({ id, name, department });
  console.log(`\n${result.message}`);
}

async function handleMarkAttendance() {
  console.log("");
  const employeeId = await ask("Employee ID: ");
  const employeeName = await ask("Employee Name: ");
  const date = await ask("Date: ");
  const status = await ask("Attendance: ");

  const result = await markAttendance({ employeeId, employeeName, date, status });
  console.log(`\n${result.message}`);
}

async function handleViewAttendance() {
  console.log("");
  const employeeId = await ask("Employee ID: ");
  const data = await getAttendanceByEmployee(employeeId);

  if (!data) {
    console.log(`\nNo records found for Employee ID ${employeeId.trim()}.`);
    return;
  }

  console.log(`\n----- ATTENDANCE DETAILS: ${data.employee.name} (ID: ${data.employee.id}) -----`);
  if (data.records.length === 0) {
    console.log("No attendance records marked yet.");
  } else {
    data.records.forEach((rec, idx) => {
      console.log(`${idx + 1}. Date: ${rec.date} | Status: ${rec.status}`);
    });
  }

  console.log("\nSummary:");
  console.log(`Total Days   : ${data.summary.totalDays}`);
  console.log(`Present Days : ${data.summary.presentDays}`);
  console.log(`Absent Days  : ${data.summary.absentDays}`);
  console.log(`Attendance % : ${data.summary.attendancePercentage}%`);
}

async function handleGenerateReport() {
  console.log("");
  const employeeId = await ask("Employee ID (or 'all' for all employees): ");
  const result = await generateAttendanceReport(employeeId);

  if (!result.success) {
    console.log(`\n${result.message}`);
    return;
  }

  console.log(`\n${result.reportText}\n`);
  console.log(result.message);
}

async function main() {
  let running = true;

  while (running) {
    printMenu();
    const rawChoice = await ask("Enter your choice: ");
    if (rawChoice === null) break;
    const choice = rawChoice.trim();

    try {
      switch (choice) {
        case "1":
          await handleRegisterEmployee();
          break;
        case "2":
          await handleMarkAttendance();
          break;
        case "3":
          await handleViewAttendance();
          break;
        case "4":
          await handleGenerateReport();
          break;
        case "5":
          console.log("\nExiting Employee Attendance System. Goodbye!");
          running = false;
          break;
        default:
          console.log("\nInvalid choice. Please enter a number between 1 and 5.");
      }
    } catch (err) {
      console.error(`\nError: ${err.message}`);
    }
  }

  close();
}

main();
