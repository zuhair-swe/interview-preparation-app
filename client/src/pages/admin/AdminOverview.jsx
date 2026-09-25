import { useEffect, useState } from 'react';
import * as adminApi from '../../api/admin';
import Spinner from '../../components/Spinner';

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi
      .getAdminStats()
      .then(({ data }) => setStats(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <h1>Overview</h1>
      <div className="stats-grid">
        <div className="stat-card card">
          <span className="stat-value">{stats.totalUsers}</span>
          <span className="stat-label">Users</span>
        </div>
        <div className="stat-card card">
          <span className="stat-value">{stats.totalQuestions}</span>
          <span className="stat-label">Questions</span>
        </div>
        <div className="stat-card card">
          <span className="stat-value">{stats.totalQuizzes}</span>
          <span className="stat-label">Quizzes completed</span>
        </div>
      </div>

      <section className="section">
        <h2>Questions by category</h2>
        <ul className="admin-category-list">
          {stats.questionsByCategory?.map((c) => (
            <li key={c._id}>
              <span>{c._id}</span>
              <span>{c.count}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Recent signups</h2>
        <ul className="admin-user-list">
          {stats.recentUsers?.map((u) => (
            <li key={u._id} className="card">
              <strong>{u.name}</strong> — {u.email}
              <span className="badge">{u.role}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
