import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as usersApi from '../api/users';

export default function QuestionCard({
  question,
  onUpdate,
  linkPrefix = '/browse',
  showActions = false,
}) {
  const { user, favoriteIds, completedIds, refreshUser } = useAuth();
  const id = question._id;
  const isFavorite = favoriteIds.has(id);
  const isComplete = completedIds.has(id);
  const canAct = showActions && user?.role === 'user';

  const handleFavorite = async (e) => {
    e.preventDefault();
    await usersApi.toggleFavorite(id);
    await refreshUser();
    onUpdate?.();
  };

  const handleComplete = async (e) => {
    e.preventDefault();
    await usersApi.toggleComplete(id);
    await refreshUser();
    onUpdate?.();
  };

  return (
    <article className={`question-card difficulty-${question.difficulty?.toLowerCase()}`}>
      <div className="question-card-header">
        <span className="badge category">{question.category}</span>
        <span className={`badge difficulty ${question.difficulty?.toLowerCase()}`}>
          {question.difficulty}
        </span>
        {isComplete && <span className="badge studied">Studied</span>}
      </div>
      <Link to={`${linkPrefix}/${id}`} className="question-card-link">
        <h3>{question.question}</h3>
      </Link>
      {question.tags?.length > 0 && (
        <div className="tags">
          {question.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      {canAct && (
        <div className="question-card-actions">
          <button
            type="button"
            className={`btn-icon ${isFavorite ? 'active' : ''}`}
            onClick={handleFavorite}
          >
            {isFavorite ? '★' : '☆'}
          </button>
          <button
            type="button"
            className={`btn-icon ${isComplete ? 'active' : ''}`}
            onClick={handleComplete}
          >
            {isComplete ? '✓' : '○'}
          </button>
        </div>
      )}
    </article>
  );
}
