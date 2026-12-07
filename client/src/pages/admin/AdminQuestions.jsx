import { useEffect, useState } from 'react';
import * as adminApi from '../../api/admin';
import { CATEGORIES, DIFFICULTIES, EMPTY_QUESTION_FORM } from '../../constants';
import Spinner from '../../components/Spinner';

export default function AdminQuestions() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(EMPTY_QUESTION_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const load = () => {
    setLoading(true);
    adminApi
      .getAdminQuestions({ limit: 200 })
      .then(({ data }) => setQuestions(data.questions))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    const payload = {
      question: form.question,
      answer: form.answer,
      category: form.category,
      difficulty: form.difficulty,
      tags: form.tags
        ? form.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
    };
    try {
      if (editingId) {
        await adminApi.updateQuestion(editingId, payload);
        setMessage('Question updated');
      } else {
        await adminApi.createQuestion(payload);
        setMessage('Question created');
      }
      setForm(EMPTY_QUESTION_FORM);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const categoryOptions = CATEGORIES.filter((c) => c !== 'All');
  const difficultyOptions = DIFFICULTIES.filter((d) => d !== 'All');

  // Show only the questions that match the search box and category filter
  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === 'All' || q.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page">
      <h1>Manage Questions</h1>
      <form onSubmit={handleSubmit} className="admin-form card">
        <h2>{editingId ? 'Edit question' : 'Add question'}</h2>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <label>
          Question
          <textarea
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            className="input textarea"
            required
            rows={3}
          />
        </label>
        <label>
          Answer
          <textarea
            value={form.answer}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
            className="input textarea"
            required
            rows={5}
          />
        </label>
        <div className="form-row">
          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="select"
            >
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Difficulty
            <select
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
              className="select"
            >
              {difficultyOptions.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Tags (comma-separated)
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            className="input"
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update' : 'Create'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_QUESTION_FORM);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="section">
        <h2>All questions ({filteredQuestions.length})</h2>
        <div className="form-row">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
            placeholder="Search questions..."
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="select"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        {filteredQuestions.length === 0 && !loading && (
          <p className="empty">No questions match this search.</p>
        )}
        {loading ? (
          <Spinner />
        ) : (
          <ul className="admin-list">
            {filteredQuestions.map((q) => (
              <li key={q._id} className="admin-list-item card">
                <div>
                  <span className="badge category">{q.category}</span>
                  <span className={`badge difficulty ${q.difficulty?.toLowerCase()}`}>
                    {q.difficulty}
                  </span>
                  <p className="admin-question-preview">{q.question}</p>
                </div>
                <div className="admin-list-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setEditingId(q._id);
                      setForm({
                        question: q.question,
                        answer: q.answer,
                        category: q.category,
                        difficulty: q.difficulty,
                        tags: (q.tags || []).join(', '),
                      });
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={async () => {
                      if (!confirm('Delete this question?')) return;
                      await adminApi.deleteQuestion(q._id);
                      load();
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
