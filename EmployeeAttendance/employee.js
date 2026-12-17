const fs = require("fs").promises;
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");
const EMPLOYEES_FILE = path.join(DATA_DIR, "employees.json");

/**
 * Ensure the data directory and JSON file exist.
 */
async function ensureJsonFile(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify([], null, 2), "utf8");
  }
}

/**
 * Read and parse a JSON array file.
 * @param {string} filePath
 * @returns {Promise<Array>}
 */
async function readJsonArray(filePath) {
  await ensureJsonFile(filePath);
  const content = await fs.readFile(filePath, "utf8");
  if (!content.trim()) return [];
  const parsed = JSON.parse(content);
  return Array.isArray(parsed) ? parsed : [];
}

/**
 * Write a JSON array to disk.
 * @param {string} filePath
 * @param {Array} data
 */
async function writeJsonArray(filePath, data) {
  await ensureJsonFile(filePath);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

/**
 * Register a new employee.
 * @param {{ id: string, name: string, department?: string }} employee
 */
async function registerEmployee({ id, name, department = "" }) {
  const empId = String(id || "").trim();
  const empName = String(name || "").trim();
  const empDept = String(department || "").trim();

  if (!empId || !empName) {
    return { success: false, message: "Employee ID and Employee Name are required." };
  }

  const employees = await readJsonArray(EMPLOYEES_FILE);
  if (employees.some((e) => String(e.id) === empId)) {
    return { success: false, message: `Employee with ID ${empId} is already registered.` };
  }

  const newEmployee = {
    id: empId,
    name: empName,
    ...(empDept ? { department: empDept } : {}),
  };

  employees.push(newEmployee);
  await writeJsonArray(EMPLOYEES_FILE, employees);

  return { success: true, message: "Employee registered successfully!", employee: newEmployee };
}

/**
 * Find an employee by ID.
 * @param {string} id
 */
async function getEmployeeById(id) {
  const empId = String(id || "").trim();
  if (!empId) return null;
  const employees = await readJsonArray(EMPLOYEES_FILE);
  return employees.find((e) => String(e.id) === empId) || null;
}

/**
 * Return all registered employees.
 */
async function getAllEmployees() {
  return readJsonArray(EMPLOYEES_FILE);
}

module.exports = {
  EMPLOYEES_FILE,
  readJsonArray,
  writeJsonArray,
  registerEmployee,
  getEmployeeById,
  getAllEmployees,
};
