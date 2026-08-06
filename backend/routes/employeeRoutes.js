// routes/employeeRoutes.js
// Defines the /employees endpoints and wires them to controller functions.

const express = require('express');
const router = express.Router();
const {
  getEmployees,
  getEmployee,
  addEmployee,
  editEmployee,
  removeEmployee,
} = require('../controllers/employeeController');

router.get('/', getEmployees);        // GET    /employees?search=term
router.get('/:id', getEmployee);      // GET    /employees/:id
router.post('/', addEmployee);        // POST   /employees
router.put('/:id', editEmployee);     // PUT    /employees/:id
router.delete('/:id', removeEmployee);// DELETE /employees/:id

module.exports = router;
