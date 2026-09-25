import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as quizApi from '../../api/quiz';
import { CATEGORIES, DIFFICULTIES, QUIZ_SIZES, QUIZ_TIMERS } from '../../constants';

export default function QuizSetup() {
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [count, setCount] = useState(10);
  const [timedMinutes, setTimedMinutes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const startQuiz = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await quizApi.startQuiz({
        category,
        difficulty,
        count,
        timedMinutes,
      });
      navigate('/app/quiz/session', {
        state: {
          attemptId: data.attemptId,
          questions: data.questions,
          timedMinutes: data.timedMinutes,
          category,
          difficulty,
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Mock Interview Quiz</h1>
        <p className="subtitle">
          Answer honestly after revealing each solution — your score reflects how well
          you knew the material
        </p>
      </div>

      <div className="quiz-setup card">
        <div className="quiz-rules">
          <h3>How scoring works</h3>
          <ul>
            <li>
              <strong>Knew it</strong> — full point (you could explain this in an interview)
            </li>
            <li>
              <strong>Still learning</strong> — half point (you need more revision)
            </li>
            <li>
              <strong>Missed it</strong> — no point (review this topic soon)
            </li>
          </ul>
        </div>

        <div className="form-row">
          <label>
            Topic
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'Mixed topics' : c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Difficulty
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="select"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'Mixed difficulty' : d}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Questions
            <select value={count} onChange={(e) => setCount(Number(e.target.value))} className="select">
              {QUIZ_SIZES.map((n) => (
                <option key={n} value={n}>
                  {n} questions
                </option>
              ))}
            </select>
          </label>
          <label>
            Timer (optional)
            <select
              value={timedMinutes ?? ''}
              onChange={(e) =>
                setTimedMinutes(e.target.value ? Number(e.target.value) : null)
              }
              className="select"
            >
              {QUIZ_TIMERS.map((t) => (
                <option key={t ?? 'none'} value={t ?? ''}>
                  {t ? `${t} minutes total` : 'No timer'}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && <p className="error">{error}</p>}
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={startQuiz}
          disabled={loading}
        >
          {loading ? 'Preparing quiz...' : 'Start mock quiz'}
        </button>
      </div>
    </div>
  );
}
