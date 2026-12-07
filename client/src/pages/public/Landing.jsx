import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as questionsApi from '../../api/questions';

// Pick one question for today, based on the day of the year.
// Everyone sees the same question on the same day, and it changes tomorrow.
function pickTodayQuestion(list) {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayNumber = Math.floor((now - startOfYear) / 86400000);
  return list[dayNumber % list.length];
}

const FEATURES = [
  {
    title: 'Question Bank',
    desc: 'Curated JS, React, Node, DSA & system design questions for campus and startup interviews.',
    to: '/browse',
    cta: 'Explore bank',
  },
  {
    title: 'Mock Quiz',
    desc: 'Timed sessions with self-rating — knew, learning, or missed — and a score breakdown.',
    to: '/register',
    cta: 'Start practicing',
  },
  {
    title: 'Track Progress',
    desc: 'See completion by category, weak areas, and quiz history to focus your revision.',
    to: '/register',
    cta: 'Create account',
  },
];

const STEPS = [
  { n: '1', title: 'Sign up free', text: 'Create your account in under a minute.' },
  { n: '2', title: 'Practice daily', text: 'Read questions, reveal answers, mark topics done.' },
  { n: '3', title: 'Take mock quizzes', text: 'Simulate interview pressure with timed sessions.' },
  { n: '4', title: 'Fix weak areas', text: 'Dashboard shows categories you need to revise.' },
];

export default function Landing() {
  const [todayQuestion, setTodayQuestion] = useState(null);

  useEffect(() => {
    questionsApi
      .getQuestions({ limit: 100 })
      .then(({ data }) => {
        if (data.questions.length > 0) {
          setTodayQuestion(pickTodayQuestion(data.questions));
        }
      })
      .catch(() => {
        // If the API is down, just hide this section
      });
  }, []);

  return (
    <div className="landing">
      <section className="hero">
        <p className="hero-tag">For freshers & junior developers</p>
        <h1>Prepare for technical interviews with confidence</h1>
        <p className="hero-desc">
          PrepForge gives you structured practice, scored mock quizzes, and progress
          tracking — everything you need before your first software interview.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary btn-lg">
            Get started — it&apos;s free
          </Link>
          <Link to="/browse" className="btn btn-ghost btn-lg">
            Browse questions
          </Link>
        </div>
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <div key={f.title} className="feature-card card">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <Link to={f.to} className="feature-link">
              {f.cta} →
            </Link>
          </div>
        ))}
      </section>

      {todayQuestion && (
        <section className="section card">
          <h2>Question of the day</h2>
          <p>{todayQuestion.question}</p>
          <p>
            <span className="badge category">{todayQuestion.category}</span>{' '}
            <span className={`badge difficulty ${todayQuestion.difficulty?.toLowerCase()}`}>
              {todayQuestion.difficulty}
            </span>
          </p>
          <Link to={`/browse/${todayQuestion._id}`} className="btn btn-primary">
            See the answer →
          </Link>
        </section>
      )}

      <section className="steps-section card">
        <h2>How it works</h2>
        <div className="steps">
          {STEPS.map((s) => (
            <div key={s.n} className="step">
              <span className="step-num">{s.n}</span>
              <div>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
