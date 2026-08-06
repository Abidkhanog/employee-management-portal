// controllers/employeeController.js
// Handles HTTP request/response logic and input validation.
// Business logic / SQL lives in the model layer.

const employeeModel = require('../models/employeeModel');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validates the incoming employee payload.
// Returns an array of error messages (empty array = valid).
function validateEmployeeInput({ name, email, department, salary }, isUpdate = false) {
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name is required and must be at least 2 characters long.');
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.push('A valid email address is required.');
  }

  if (!department || typeof department !== 'string' || department.trim().length < 2) {
    errors.push('Department is required.');
  }

  if (salary === undefined || salary === null || salary === '') {
    errors.push('Salary is required.');
  } else if (isNaN(salary) || Number(salary) < 0) {
    errors.push('Salary must be a positive number.');
  }

  return errors;
}

// GET /employees?search=term
async function getEmployees(req, res) {
  try {
    const { search } = req.query;
    const employees = await employeeModel.getAllEmployees(search);
    res.status(200).json({ success: true, data: employees, count: employees.length });
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch employees.' });
  }
}

// GET /employees/:id
async function getEmployee(req, res) {
  try {
    const { id } = req.params;
    const employee = await employeeModel.getEmployeeById(id);

    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }

    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    console.error('Error fetching employee:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch employee.' });
  }
}

// POST /employees
async function addEmployee(req, res) {
  try {
    const errors = validateEmployeeInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors });
    }

    const { name, email, department, salary } = req.body;

    const existing = await employeeModel.getEmployeeByEmail(email);
    if (existing) {
      return res.status(409).json({ success: false, message: 'An employee with this email already exists.' });
    }

    const employee = await employeeModel.createEmployee({
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      salary: Number(salary),
    });

    res.status(201).json({ success: true, data: employee, message: 'Employee created successfully.' });
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ success: false, message: 'Failed to create employee.' });
  }
}

// PUT /employees/:id
async function editEmployee(req, res) {
  try {
    const { id } = req.params;

    const existing = await employeeModel.getEmployeeById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }

    const errors = validateEmployeeInput(req.body, true);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors });
    }

    const { name, email, department, salary } = req.body;

    const emailOwner = await employeeModel.getEmployeeByEmail(email, id);
    if (emailOwner) {
      return res.status(409).json({ success: false, message: 'Another employee already uses this email.' });
    }

    const updated = await employeeModel.updateEmployee(id, {
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      salary: Number(salary),
    });

    res.status(200).json({ success: true, data: updated, message: 'Employee updated successfully.' });
  } catch (error) {
    console.error('Error updating employee:', error);
    res.status(500).json({ success: false, message: 'Failed to update employee.' });
  }
}

// DELETE /employees/:id
async function removeEmployee(req, res) {
  try {
    const { id } = req.params;

    const existing = await employeeModel.getEmployeeById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }

    await employeeModel.deleteEmployee(id);
    res.status(200).json({ success: true, message: 'Employee deleted successfully.' });
  } catch (error) {
    console.error('Error deleting employee:', error);
    res.status(500).json({ success: false, message: 'Failed to delete employee.' });
  }
}

module.exports = {
  getEmployees,
  getEmployee,
  addEmployee,
  editEmployee,
  removeEmployee,
};
