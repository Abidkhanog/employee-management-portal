// src/pages/EmployeeList.jsx
import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchEmployees, deleteEmployee, extractErrorMessage } from '../api/employeeService';
import EmployeeTable from '../components/EmployeeTable';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import '../styles/table.css';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadEmployees = useCallback((term) => {
    setLoading(true);
    setError('');
    fetchEmployees(term)
      .then(setEmployees)
      .catch((err) => setError(extractErrorMessage(err).message))
      .finally(() => setLoading(false));
  }, []);

  // Debounce search input so we don't fire a request on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => loadEmployees(search), 300);
    return () => clearTimeout(timer);
  }, [search, loadEmployees]);

  async function handleDelete(id) {
    try {
      await deleteEmployee(id);
      setNotice('Employee deleted successfully.');
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      setTimeout(() => setNotice(''), 3000);
    } catch (err) {
      setError(extractErrorMessage(err).message);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Register</span>
          <h1>Employee List</h1>
          <p className="subtitle">{employees.length} record{employees.length === 1 ? '' : 's'} on file.</p>
        </div>
        <Link to="/employees/add" className="btn btn-primary">
          + Add Employee
        </Link>
      </div>

      {notice && <div className="alert alert-success">{notice}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <div className="card">
        {loading ? <Loader /> : <EmployeeTable employees={employees} onDelete={handleDelete} />}
      </div>
    </div>
  );
}

export default EmployeeList;
