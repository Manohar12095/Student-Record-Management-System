const fs = require("fs").promises;
const path = require("path");

const DATA_FILE = path.join(__dirname, "students.json");

/**
 * Ensure the JSON data file exists; initialize with an empty array if missing.
 */
async function ensureDataFile(filePath = DATA_FILE) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify([], null, 2), "utf8");
  }
}

/**
 * Read and parse JSON array data from the given file path.
 * @param {string} [filePath]
 * @returns {Promise<Array>}
 */
async function readData(filePath = DATA_FILE) {
  await ensureDataFile(filePath);
  const content = await fs.readFile(filePath, "utf8");
  if (!content.trim()) {
    return [];
  }
  const parsed = JSON.parse(content);
  return Array.isArray(parsed) ? parsed : [];
}

/**
 * Serialize and write JSON array data to the given file path.
 * @param {Array} data
 * @param {string} [filePath]
 * @returns {Promise<void>}
 */
async function writeData(data, filePath = DATA_FILE) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

module.exports = {
  DATA_FILE,
  readData,
  writeData,
};
