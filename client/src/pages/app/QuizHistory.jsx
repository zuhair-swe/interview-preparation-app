import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as quizApi from '../../api/quiz';
import Spinner from '../../components/Spinner';

export default function QuizHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    quizApi
      .getQuizHistory()
      .then(({ data }) => setHistory(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Quiz History</h1>
        <p className="subtitle">All your completed mock interview sessions</p>
      </div>
      {history.length === 0 ? (
        <p className="empty">
          No quizzes yet. <Link to="/app/quiz">Take your first mock quiz</Link>
        </p>
      ) : (
        <ul className="history-table">
          {history.map((a) => (
            <li key={a._id} className="card history-row">
              <div>
                <strong className={a.percentage >= 70 ? 'score-good' : 'score-ok'}>
                  {a.percentage}%
                </strong>
                <span>
                  {a.category} · {a.difficulty} · {a.questionCount} questions
                </span>
                <span className="history-date">
                  {new Date(a.completedAt).toLocaleDateString(undefined, {
                    dateStyle: 'medium',
                  })}
                </span>
              </div>
              <Link to={`/app/quiz/results/${a._id}`} className="btn btn-ghost btn-sm">
                Review
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
