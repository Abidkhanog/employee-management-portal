// src/components/EmployeeForm.jsx
// Shared form used by both the Add Employee and Edit Employee pages.
// Handles local field state, client-side validation, and submission,
// but leaves the actual API call to the parent (via onSubmit).

import { useState } from 'react';

const DEPARTMENTS = [
  'Engineering',
  'Marketing',
  'Sales',
  'Human Resources',
  'Finance',
  'Operations',
  'Customer Support',
];

const initialState = { name: '', email: '', department: '', salary: '' };

function validate(form) {
  const errors = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.department) {
    errors.department = 'Select a department.';
  }
  if (form.salary === '' || isNaN(form.salary) || Number(form.salary) < 0) {
    errors.salary = 'Salary must be a positive number.';
  }

  return errors;
}

function EmployeeForm({ defaultValues = initialState, onSubmit, submitLabel = 'Save Employee', submitting = false, serverErrors = [] }) {
  const [form, setForm] = useState(defaultValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate({ ...form }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, department: true, salary: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    await onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department,
      salary: Number(form.salary),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {serverErrors.length > 0 && (
        <div className="alert alert-error">
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {serverErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={`field${touched.name && errors.name ? ' has-error' : ''}`}>
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onBlur={() => handleBlur('name')}
          placeholder="e.g. Priya Sharma"
        />
        {touched.name && errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className={`field${touched.email && errors.email ? ' has-error' : ''}`}>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          placeholder="e.g. priya.sharma@company.com"
        />
        {touched.email && errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className={`field${touched.department && errors.department ? ' has-error' : ''}`}>
        <label htmlFor="department">Department</label>
        <select
          id="department"
          value={form.department}
          onChange={(e) => handleChange('department', e.target.value)}
          onBlur={() => handleBlur('department')}
        >
          <option value="" disabled>
            Select a department
          </option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {touched.department && errors.department && <span className="error-text">{errors.department}</span>}
      </div>

      <div className={`field${touched.salary && errors.salary ? ' has-error' : ''}`}>
        <label htmlFor="salary">Annual salary (INR)</label>
        <input
          id="salary"
          type="number"
          min="0"
          step="1000"
          value={form.salary}
          onChange={(e) => handleChange('salary', e.target.value)}
          onBlur={() => handleBlur('salary')}
          placeholder="e.g. 850000"
        />
        {touched.salary && errors.salary && <span className="error-text">{errors.salary}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;
