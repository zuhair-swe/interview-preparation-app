import { Link } from 'react-router-dom';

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
  {
    title: 'AI Tutor & Coach',
    desc: 'Get hints, fresher-friendly explanations, answer feedback, and a personalized 7-day study plan.',
    to: '/register',
    cta: 'Try AI features',
  },
];

const STEPS = [
  { n: '1', title: 'Sign up free', text: 'Create your account in under a minute.' },
  { n: '2', title: 'Practice daily', text: 'Read questions, reveal answers, mark topics done.' },
  { n: '3', title: 'Take mock quizzes', text: 'Simulate interview pressure with timed sessions.' },
  { n: '4', title: 'Fix weak areas', text: 'Dashboard shows categories you need to revise.' },
];

export default function Landing() {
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
