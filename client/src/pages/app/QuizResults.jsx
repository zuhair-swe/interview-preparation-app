import { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import * as quizApi from '../../api/quiz';
import Spinner from '../../components/Spinner';

import { RATING_LABELS } from '../../constants';

export default function QuizResults() {
  const { attemptId } = useParams();
  const { state } = useLocation();
  const [results, setResults] = useState(state?.results || null);
  const [loading, setLoading] = useState(!state?.results);
  const [error, setError] = useState('');

  useEffect(() => {
    if (state?.results) return;
    quizApi
      .getQuizAttempt(attemptId)
      .then(({ data }) => setResults(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [attemptId, state]);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;
  if (!results) return null;

  const mins = Math.floor((results.durationSec || 0) / 60);
  const secs = (results.durationSec || 0) % 60;
  const counts = results.ratingCounts || {
    knew: results.breakdown?.filter((b) => b.rating === 'knew').length || 0,
    learning: results.breakdown?.filter((b) => b.rating === 'learning').length || 0,
    missed: results.breakdown?.filter((b) => b.rating === 'missed').length || 0,
  };

  const grade =
    results.percentage >= 80
      ? 'Excellent'
      : results.percentage >= 60
        ? 'Good'
        : results.percentage >= 40
          ? 'Keep practicing'
          : 'Needs work';

  return (
    <div className="page">
      <div className="results-hero card">
        <p className="results-grade">{grade}</p>
        <div className="results-score-circle">
          <span className="score-big">{results.percentage}%</span>
          <span className="score-sub">
            {results.score} / {results.maxScore} points
          </span>
        </div>
        <p className="subtitle">
          {results.category} · {results.difficulty} · {mins}m {secs}s
        </p>
        <div className="results-counts">
          <span className="count-knew">✓ {counts.knew} knew</span>
          <span className="count-learning">~ {counts.learning} learning</span>
          <span className="count-missed">✗ {counts.missed} missed</span>
        </div>
        <div className="results-actions">
          <Link to="/app/quiz" className="btn btn-primary">
            Take another quiz
          </Link>
          <Link to="/app/dashboard" className="btn btn-ghost">
            Dashboard
          </Link>
        </div>
      </div>

      <section className="section">
        <h2>Question breakdown</h2>
        <ul className="breakdown-list">
          {results.breakdown?.map((item, i) => (
            <li key={item.questionId || i} className={`breakdown-item card rating-${item.rating}`}>
              <div className="breakdown-header">
                <span className={`badge rating-badge ${item.rating}`}>
                  {RATING_LABELS[item.rating]}
                </span>
                <span className="badge category">{item.category}</span>
              </div>
              <p className="breakdown-q">{item.question}</p>
              <details>
                <summary>View answer</summary>
                <p className="breakdown-a">{item.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
