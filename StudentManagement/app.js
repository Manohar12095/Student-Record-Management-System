const readline = require("readline");
const {
  addStudent,
  getAllStudents,
  searchStudentById,
  updateStudent,
  deleteStudent,
} = require("./student");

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
  console.log("\n===== STUDENT MANAGEMENT SYSTEM =====\n");
  console.log("1. Add Student");
  console.log("2. View All Students");
  console.log("3. Search Student");
  console.log("4. Update Student");
  console.log("5. Delete Student");
  console.log("6. Exit\n");
}

function formatStudent(student) {
  console.log(`Student ID   : ${student.id}`);
  console.log(`Student Name : ${student.name}`);
  console.log(`Course       : ${student.course}`);
  console.log(`Email        : ${student.email}`);
}

async function handleAddStudent() {
  console.log("");
  const id = await ask("Student ID: ");
  const name = await ask("Student Name: ");
  const course = await ask("Course: ");
  const email = await ask("Email: ");

  const result = await addStudent({ id, name, course, email });
  console.log(`\n${result.message}`);
}

async function handleViewAllStudents() {
  const students = await getAllStudents();
  console.log("\n----- ALL STUDENTS -----");
  if (students.length === 0) {
    console.log("No student records found.");
    return;
  }

  students.forEach((student, idx) => {
    console.log(`\n#${idx + 1}`);
    formatStudent(student);
  });
}

async function handleSearchStudent() {
  console.log("");
  const id = await ask("Enter Student ID to search: ");
  const student = await searchStudentById(id);

  if (!student) {
    console.log(`\nStudent with ID ${id.trim()} not found.`);
    return;
  }

  console.log("\n----- STUDENT DETAILS -----");
  formatStudent(student);
}

async function handleUpdateStudent() {
  console.log("");
  const id = await ask("Enter Student ID to update: ");
  const existing = await searchStudentById(id);

  if (!existing) {
    console.log(`\nStudent with ID ${id.trim()} not found.`);
    return;
  }

  console.log("\nLeave blank to keep existing value.");
  const name = await ask(`Student Name (${existing.name}): `);
  const course = await ask(`Course (${existing.course}): `);
  const email = await ask(`Email (${existing.email}): `);

  const result = await updateStudent(id, { name, course, email });
  console.log(`\n${result.message}`);
}

async function handleDeleteStudent() {
  console.log("");
  const id = await ask("Enter Student ID to delete: ");
  const result = await deleteStudent(id);
  console.log(`\n${result.message}`);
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
          await handleAddStudent();
          break;
        case "2":
          await handleViewAllStudents();
          break;
        case "3":
          await handleSearchStudent();
          break;
        case "4":
          await handleUpdateStudent();
          break;
        case "5":
          await handleDeleteStudent();
          break;
        case "6":
          console.log("\nExiting Student Management System. Goodbye!");
          running = false;
          break;
        default:
          console.log("\nInvalid choice. Please enter a number between 1 and 6.");
      }
    } catch (err) {
      console.error(`\nError: ${err.message}`);
    }
  }

  close();
}

main();
