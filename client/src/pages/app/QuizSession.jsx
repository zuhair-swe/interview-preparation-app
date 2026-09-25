import { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as quizApi from '../../api/quiz';
import * as questionsApi from '../../api/questions';

import { QUIZ_RATINGS } from '../../constants';

export default function QuizSession() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [responses, setResponses] = useState([]);
  const [questionStart, setQuestionStart] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [answerText, setAnswerText] = useState('');
  const [loadingAnswer, setLoadingAnswer] = useState(false);

  const attemptId = state?.attemptId;
  const questions = state?.questions || [];
  const timedMinutes = state?.timedMinutes;
  const totalSec = timedMinutes ? timedMinutes * 60 : null;

  useEffect(() => {
    if (!attemptId || questions.length === 0) {
      navigate('/app/quiz', { replace: true });
    }
  }, [attemptId, questions, navigate]);

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const submittedRef = useRef(false);
  useEffect(() => {
    if (totalSec && elapsed >= totalSec && !submittedRef.current) {
      submittedRef.current = true;
      handleSubmit(true);
    }
  }, [elapsed, totalSec]);

  const current = questions[index];

  useEffect(() => {
    setShowAnswer(false);
    setAnswerText('');
  }, [index]);

  const revealAnswer = async () => {
    setLoadingAnswer(true);
    try {
      const { data } = await questionsApi.getQuestionById(current._id);
      setAnswerText(data.answer);
      setShowAnswer(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingAnswer(false);
    }
  };

  const answered = responses.length;
  const progress = ((index + 1) / questions.length) * 100;

  const recordRating = useCallback(
    (rating) => {
      const timeSpentSec = Math.round((Date.now() - questionStart) / 1000);
      setResponses((prev) => {
        const filtered = prev.filter((r) => r.questionId !== current._id);
        return [...filtered, { questionId: current._id, rating, timeSpentSec }];
      });
      setShowAnswer(false);
      if (index < questions.length - 1) {
        setIndex((i) => i + 1);
        setQuestionStart(Date.now());
      }
    },
    [current, index, questions.length, questionStart]
  );

  const handleSubmit = async (auto = false) => {
    if (!auto && responses.length < questions.length) {
      setError(`Rate all ${questions.length} questions before submitting (${responses.length} done)`);
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const { data } = await quizApi.submitQuiz(attemptId, {
        responses,
        durationSec: elapsed,
      });
      navigate(`/app/quiz/results/${attemptId}`, { state: { results: data } });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (!current) return null;

  const currentResponse = responses.find((r) => r.questionId === current._id);
  const timeLeft = totalSec ? totalSec - elapsed : null;
  const isLast = index === questions.length - 1;
  const allRated = responses.length === questions.length;

  return (
    <div className="page quiz-session-page">
      <div className="quiz-top-bar">
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="quiz-meta-row">
          <span>
            Q {index + 1} / {questions.length}
          </span>
          <span>{answered} rated</span>
          {timeLeft !== null && (
            <span className={timeLeft < 60 ? 'timer-warn' : ''}>
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')} left
            </span>
          )}
          <span>{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')} elapsed</span>
        </div>
      </div>

      <div className="quiz-card card">
        <div className="detail-meta">
          <span className="badge category">{current.category}</span>
          <span className={`badge difficulty ${current.difficulty?.toLowerCase()}`}>
            {current.difficulty}
          </span>
        </div>
        <h2 className="quiz-question">{current.question}</h2>

        {!showAnswer ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={revealAnswer}
            disabled={loadingAnswer}
          >
            {loadingAnswer ? 'Loading...' : 'Reveal answer'}
          </button>
        ) : (
          <>
            <div className="answer-box">
              <p>{answerText}</p>
            </div>
            <p className="rating-prompt">How well could you explain this in an interview?</p>
            <div className="rating-buttons">
              {QUIZ_RATINGS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`rating-btn ${r.className} ${currentResponse?.rating === r.id ? 'selected' : ''}`}
                  onClick={() => recordRating(r.id)}
                >
                  <strong>{r.label}</strong>
                  <span>{r.desc}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {error && <p className="error">{error}</p>}

      <div className="quiz-nav">
        <button
          type="button"
          className="btn btn-ghost"
          disabled={index === 0}
          onClick={() => {
            setIndex((i) => i - 1);
            setShowAnswer(false);
            setQuestionStart(Date.now());
          }}
        >
          Previous
        </button>
        {isLast && allRated ? (
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => handleSubmit(false)}
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Finish & see results'}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost"
            disabled={!isLast}
            onClick={() => handleSubmit(false)}
          >
            Submit early
          </button>
        )}
      </div>
    </div>
  );
}
