// models/employeeModel.js
// All raw SQL for the employees table lives here. Controllers call these
// functions instead of writing SQL directly, so the query logic stays
// in one place and is easy to test or swap out later.

const { pool } = require('../config/db');

// Fetch all employees, optionally filtered by a search term against
// name, email, or department.
async function getAllEmployees(search) {
  let query = 'SELECT * FROM employees';
  const params = [];

  if (search) {
    query += ' WHERE name LIKE ? OR email LIKE ? OR department LIKE ?';
    const term = `%${search}%`;
    params.push(term, term, term);
  }

  query += ' ORDER BY created_at DESC';

  const [rows] = await pool.query(query, params);
  return rows;
}

async function getEmployeeById(id) {
  const [rows] = await pool.query('SELECT * FROM employees WHERE id = ?', [id]);
  return rows[0];
}

async function createEmployee({ name, email, department, salary }) {
  const [result] = await pool.query(
    'INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)',
    [name, email, department, salary]
  );
  return getEmployeeById(result.insertId);
}

async function updateEmployee(id, { name, email, department, salary }) {
  await pool.query(
    'UPDATE employees SET name = ?, email = ?, department = ?, salary = ? WHERE id = ?',
    [name, email, department, salary, id]
  );
  return getEmployeeById(id);
}

async function deleteEmployee(id) {
  const [result] = await pool.query('DELETE FROM employees WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

async function getEmployeeByEmail(email, excludeId = null) {
  let query = 'SELECT * FROM employees WHERE email = ?';
  const params = [email];

  if (excludeId) {
    query += ' AND id != ?';
    params.push(excludeId);
  }

  const [rows] = await pool.query(query, params);
  return rows[0];
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeByEmail,
};
