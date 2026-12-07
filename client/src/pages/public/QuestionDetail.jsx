import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as questionsApi from '../../api/questions';
import { useAuth } from '../../context/AuthContext';
import * as usersApi from '../../api/users';
import Spinner from '../../components/Spinner';
import AiAssist from '../../components/AiAssist';

export default function QuestionDetail() {
  const { id } = useParams();
  const { user, favoriteIds, completedIds, refreshUser } = useAuth();
  const [question, setQuestion] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    questionsApi
      .getQuestionById(id)
      .then(({ data }) => setQuestion(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <p className="error">{error}</p>;
  if (!question) return null;

  const isFavorite = favoriteIds.has(id);
  const isComplete = completedIds.has(id);
  const canInteract = user && user.role === 'user';

  return (
    <div className="page question-detail">
      <Link to="/browse" className="back-link">
        ← Back to question bank
      </Link>
      <div className="detail-meta">
        <span className="badge category">{question.category}</span>
        <span className={`badge difficulty ${question.difficulty?.toLowerCase()}`}>
          {question.difficulty}
        </span>
      </div>
      <h1>{question.question}</h1>
      {question.tags?.length > 0 && (
        <div className="tags">
          {question.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="answer-section">
        {user ? (
          <>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowAnswer((s) => !s)}
            >
              {showAnswer ? 'Hide answer' : 'Reveal answer'}
            </button>
            {showAnswer && (
              <div className="answer-box">
                <p>{question.answer}</p>
              </div>
            )}
          </>
        ) : (
          <div className="guest-lock card">
            <p>Answers are available after you sign in.</p>
            <Link to="/login" className="btn btn-primary">
              Log in to view answer
            </Link>
          </div>
        )}
      </div>
      {user?.role === 'user' && (
        <AiAssist questionId={id} questionText={question.question} />
      )}

      {canInteract && (
        <div className="detail-actions">
          <button
            type="button"
            className={`btn ${isFavorite ? 'btn-primary' : 'btn-ghost'}`}
            onClick={async () => {
              await usersApi.toggleFavorite(id);
              await refreshUser();
            }}
          >
            {isFavorite ? '★ Favorited' : '☆ Add to favorites'}
          </button>
          <button
            type="button"
            className={`btn ${isComplete ? 'btn-primary' : 'btn-ghost'}`}
            onClick={async () => {
              await usersApi.toggleComplete(id);
              await refreshUser();
            }}
          >
            {isComplete ? '✓ Completed' : '○ Mark as studied'}
          </button>
        </div>
      )}
      {user?.role === 'admin' && (
        <p className="hint">
          As admin, manage questions in the{' '}
          <Link to="/admin/questions">admin panel</Link>.
        </p>
      )}
    </div>
  );
}
