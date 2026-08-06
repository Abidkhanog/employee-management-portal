// src/pages/EditEmployee.jsx
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchEmployee, updateEmployee, extractErrorMessage } from '../api/employeeService';
import EmployeeForm from '../components/EmployeeForm';
import Loader from '../components/Loader';

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState([]);

  useEffect(() => {
    let active = true;
    fetchEmployee(id)
      .then((data) => {
        if (active) setEmployee(data);
      })
      .catch((err) => {
        if (active) setLoadError(extractErrorMessage(err).message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSubmit(payload) {
    setSubmitting(true);
    setServerErrors([]);
    try {
      await updateEmployee(id, payload);
      navigate('/employees', { state: { justUpdated: true } });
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
          <span className="eyebrow">Edit Record</span>
          <h1>Edit Employee</h1>
          <p className="subtitle">Update details for this employee.</p>
        </div>
      </div>

      {loading && <Loader />}

      {!loading && loadError && (
        <div className="card" style={{ padding: 28, maxWidth: 520 }}>
          <div className="alert alert-error">{loadError}</div>
          <Link to="/employees" className="btn btn-secondary">
            Back to Employee List
          </Link>
        </div>
      )}

      {!loading && employee && (
        <div className="card" style={{ padding: 28, maxWidth: 520 }}>
          <EmployeeForm
            defaultValues={{
              name: employee.name,
              email: employee.email,
              department: employee.department,
              salary: String(employee.salary),
            }}
            onSubmit={handleSubmit}
            submitting={submitting}
            serverErrors={serverErrors}
            submitLabel="Save Changes"
          />
        </div>
      )}
    </div>
  );
}

export default EditEmployee;
