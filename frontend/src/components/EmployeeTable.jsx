// src/components/EmployeeTable.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

function EmployeeTable({ employees, onDelete }) {
  const navigate = useNavigate();
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  async function handleDeleteClick(employee) {
    if (pendingDeleteId === employee.id) {
      await onDelete(employee.id);
      setPendingDeleteId(null);
    } else {
      setPendingDeleteId(employee.id);
    }
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <span className="stamp">No records found</span>
        <p>Try a different search term, or add a new employee to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Joined</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td className="id-cell">#{String(employee.id).padStart(4, '0')}</td>
              <td className="name-cell">{employee.name}</td>
              <td className="email-cell">{employee.email}</td>
              <td>
                <span className="dept-badge">{employee.department}</span>
              </td>
              <td className="salary-cell">{currencyFormatter.format(employee.salary)}</td>
              <td className="data-mono text-soft">
                {employee.created_at ? dateFormatter.format(new Date(employee.created_at)) : '—'}
              </td>
              <td className="actions-cell">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate(`/employees/edit/${employee.id}`)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteClick(employee)}
                >
                  {pendingDeleteId === employee.id ? 'Confirm delete' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
