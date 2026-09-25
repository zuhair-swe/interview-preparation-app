import { useEffect, useState } from 'react';
import * as adminApi from '../../api/admin';
import Spinner from '../../components/Spinner';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = () => {
    setLoading(true);
    adminApi
      .getAdminUsers()
      .then(({ data }) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    try {
      await adminApi.updateUserRole(id, role);
      setMessage('Role updated');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this user and all their quiz data?')) return;
    try {
      await adminApi.deleteUser(id);
      setMessage('User deleted');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <h1>Users</h1>
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <span className={`badge ${u.role === 'admin' ? 'admin-badge' : ''}`}>
                  {u.role}
                </span>
              </td>
              <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              <td className="table-actions">
                {u.role === 'user' ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => changeRole(u._id, 'admin')}
                  >
                    Make admin
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => changeRole(u._id, 'user')}
                  >
                    Make user
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => remove(u._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
