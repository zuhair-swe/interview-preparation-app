import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as usersApi from '../../api/users';
import Spinner from '../../components/Spinner';
import StudyPlan from '../../components/StudyPlan';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    usersApi
      .getStats()
      .then(({ data }) => setStats(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;
  if (!stats) return null;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Your Dashboard</h1>
        <p className="subtitle">Focus on weak areas and keep your streak going</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card card highlight">
          <span className="stat-value">{stats.completionRate}%</span>
          <span className="stat-label">Topics studied</span>
        </div>
        <div className="stat-card card">
          <span className="stat-value">{stats.avgQuizScore}%</span>
          <span className="stat-label">Avg quiz score</span>
        </div>
        <div className="stat-card card">
          <span className="stat-value">{stats.completedCount}</span>
          <span className="stat-label">Questions done</span>
        </div>
        <div className="stat-card card">
          <span className="stat-value">{stats.totalQuizzes}</span>
          <span className="stat-label">Quizzes taken</span>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/app/quiz" className="action-card card">
          <h3>Take a mock quiz</h3>
          <p>Timed session with scored results</p>
        </Link>
        <Link to="/app/practice" className="action-card card">
          <h3>Practice mode</h3>
          <p>Study questions at your own pace</p>
        </Link>
        <Link to="/app/coach" className="action-card card ai-action">
          <h3>AI Interview Coach</h3>
          <p>Ask questions and get instant guidance</p>
        </Link>
      </div>

      <StudyPlan />

      {stats.weakCategories?.length > 0 && (
        <section className="section card warn-card">
          <h2>Focus next on</h2>
          <p>These categories are below 50% completion:</p>
          <div className="weak-tags">
            {stats.weakCategories.map((c) => (
              <span key={c} className="badge category">
                {c}
              </span>
            ))}
          </div>
          <Link to="/app/practice" className="btn btn-primary">
            Practice weak topics
          </Link>
        </section>
      )}

      <section className="section">
        <h2>Progress by category</h2>
        <div className="progress-list">
          {stats.categoryProgress
            .filter((c) => c.total > 0)
            .map((c) => (
              <div key={c.category} className="progress-row">
                <div className="progress-label">
                  <span>{c.category}</span>
                  <span>
                    {c.completed}/{c.total}
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${c.percent}%` }} />
                </div>
              </div>
            ))}
        </div>
      </section>

      {stats.quizHistory?.length > 0 && (
        <section className="section">
          <h2>Recent quizzes</h2>
          <ul className="quiz-history-list">
            {stats.quizHistory.map((q) => (
              <li key={q._id} className="card">
                <div>
                  <strong>{q.percentage}%</strong> — {q.category} / {q.difficulty}
                </div>
                <Link to={`/app/quiz/results/${q._id}`} className="btn btn-ghost btn-sm">
                  Review
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/app/history">View all quiz history →</Link>
        </section>
      )}
    </div>
  );
}
