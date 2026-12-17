const { readData, writeData } = require("./fileHandler");

/**
 * Add a new student record if the student ID does not already exist.
 * @param {{ id: string, name: string, course: string, email: string }} student
 * @returns {Promise<{ success: boolean, message: string, student?: object }>}
 */
async function addStudent(student) {
  const id = String(student.id || "").trim();
  const name = String(student.name || "").trim();
  const course = String(student.course || "").trim();
  const email = String(student.email || "").trim();

  if (!id || !name || !course || !email) {
    return { success: false, message: "All fields (ID, Name, Course, Email) are required." };
  }

  const students = await readData();
  const exists = students.some((s) => String(s.id) === id);
  if (exists) {
    return { success: false, message: `Student with ID ${id} already exists.` };
  }

  const newStudent = { id, name, course, email };
  students.push(newStudent);
  await writeData(students);

  return { success: true, message: "Student added successfully!", student: newStudent };
}

/**
 * Retrieve all student records.
 * @returns {Promise<Array>}
 */
async function getAllStudents() {
  return readData();
}

/**
 * Find a student record by ID.
 * @param {string} id
 * @returns {Promise<object | null>}
 */
async function searchStudentById(id) {
  const targetId = String(id || "").trim();
  if (!targetId) return null;

  const students = await readData();
  return students.find((s) => String(s.id) === targetId) || null;
}

/**
 * Update an existing student's details by ID. Empty values keep existing fields.
 * @param {string} id
 * @param {{ name?: string, course?: string, email?: string }} updates
 * @returns {Promise<{ success: boolean, message: string, student?: object }>}
 */
async function updateStudent(id, updates) {
  const targetId = String(id || "").trim();
  const students = await readData();
  const index = students.findIndex((s) => String(s.id) === targetId);

  if (index === -1) {
    return { success: false, message: `Student with ID ${targetId} not found.` };
  }

  const current = students[index];
  const updated = {
    id: current.id,
    name: updates.name && updates.name.trim() ? updates.name.trim() : current.name,
    course: updates.course && updates.course.trim() ? updates.course.trim() : current.course,
    email: updates.email && updates.email.trim() ? updates.email.trim() : current.email,
  };

  students[index] = updated;
  await writeData(students);

  return { success: true, message: "Student updated successfully!", student: updated };
}

/**
 * Delete a student record by ID.
 * @param {string} id
 * @returns {Promise<{ success: boolean, message: string }>}
 */
async function deleteStudent(id) {
  const targetId = String(id || "").trim();
  const students = await readData();
  const filtered = students.filter((s) => String(s.id) !== targetId);

  if (filtered.length === students.length) {
    return { success: false, message: `Student with ID ${targetId} not found.` };
  }

  await writeData(filtered);
  return { success: true, message: "Student deleted successfully!" };
}

module.exports = {
  addStudent,
  getAllStudents,
  searchStudentById,
  updateStudent,
  deleteStudent,
};
