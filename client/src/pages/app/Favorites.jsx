import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats } from '../../api/users';
import QuestionCard from '../../components/QuestionCard';
import Spinner from '../../components/Spinner';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    getStats()
      .then(({ data }) => setFavorites(data.favorites))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Saved Questions</h1>
        <p className="subtitle">Review your bookmarked topics before interviews</p>
      </div>
      {favorites.length === 0 ? (
        <p className="empty">
          No favorites yet. <Link to="/app/practice">Practice questions</Link> and star the
          ones to revisit.
        </p>
      ) : (
        <div className="question-grid">
          {favorites.map((q) => (
            <QuestionCard
              key={q._id}
              question={q}
              linkPrefix="/browse"
              showActions
              onUpdate={load}
            />
          ))}
        </div>
      )}
    </div>
  );
}
