// src/pages/AddEmployee.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEmployee, extractErrorMessage } from '../api/employeeService';
import EmployeeForm from '../components/EmployeeForm';

function AddEmployee() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState([]);

  async function handleSubmit(payload) {
    setSubmitting(true);
    setServerErrors([]);
    try {
      await createEmployee(payload);
      navigate('/employees', { state: { justAdded: true } });
    } catch (err) {
      const { message, errors } = extractErrorMessage(err);
      setServerErrors(errors.length ? errors : [message]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">New Record</span>
          <h1>Add Employee</h1>
          <p className="subtitle">Create a new entry in the employee register.</p>
        </div>
      </div>

      <div className="card" style={{ padding: 28, maxWidth: 520 }}>
        <EmployeeForm onSubmit={handleSubmit} submitting={submitting} serverErrors={serverErrors} submitLabel="Add Employee" />
      </div>
    </div>
  );
}

export default AddEmployee;
