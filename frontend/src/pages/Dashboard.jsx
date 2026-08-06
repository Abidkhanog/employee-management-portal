// src/pages/Dashboard.jsx
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEmployees, extractErrorMessage } from '../api/employeeService';
import Loader from '../components/Loader';
import '../styles/dashboard.css';

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchEmployees()
      .then((data) => {
        if (active) setEmployees(data);
      })
      .catch((err) => {
        if (active) setError(extractErrorMessage(err).message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = employees.length;
    const totalSalary = employees.reduce((sum, e) => sum + Number(e.salary), 0);
    const avgSalary = total ? totalSalary / total : 0;
    const departments = new Map();
    employees.forEach((e) => {
      departments.set(e.department, (departments.get(e.department) || 0) + 1);
    });
    const deptBreakdown = [...departments.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));

    return { total, totalSalary, avgSalary, deptBreakdown };
  }, [employees]);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Dashboard</h1>
          <p className="subtitle">A snapshot of the current employee register.</p>
        </div>
        <Link to="/employees/add" className="btn btn-primary">
          + Add Employee
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="stat-grid">
            <div className="card stat-card">
              <span className="stamp">Total employees</span>
              <span className="value">{stats.total}</span>
            </div>
            <div className="card stat-card">
              <span className="stamp">Departments</span>
              <span className="value">{stats.deptBreakdown.length}</span>
            </div>
            <div className="card stat-card">
              <span className="stamp">Total payroll</span>
              <span className="value accent">{currencyFormatter.format(stats.totalSalary)}</span>
            </div>
            <div className="card stat-card">
              <span className="stamp">Average salary</span>
              <span className="value">{currencyFormatter.format(stats.avgSalary)}</span>
            </div>
          </div>

          <div className="card dashboard-section">
            <h2>Headcount by department</h2>
            <p className="subtitle">Distribution of employees across departments.</p>

            {stats.deptBreakdown.length === 0 ? (
              <div className="empty-state">
                <span className="stamp">No records yet</span>
                <p>Add your first employee to see department breakdowns here.</p>
              </div>
            ) : (
              <div className="dept-bars">
                {stats.deptBreakdown.map((dept) => (
                  <div className="dept-bar-row" key={dept.name}>
                    <span>{dept.name}</span>
                    <div className="dept-bar-track">
                      <div
                        className="dept-bar-fill"
                        style={{ width: `${(dept.count / stats.total) * 100}%` }}
                      />
                    </div>
                    <span className="dept-bar-count">{dept.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
