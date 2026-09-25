import useQuestions from '../hooks/useQuestions';
import Filters from './Filters';
import QuestionCard from './QuestionCard';
import Pagination from './Pagination';
import Spinner from './Spinner';

export default function QuestionList({
  title,
  subtitle,
  showCount = false,
  linkPrefix = '/browse',
  showActions = false,
  onUpdate,
}) {
  const {
    questions,
    search,
    setSearch,
    category,
    setCategory,
    difficulty,
    setDifficulty,
    page,
    setPage,
    pages,
    total,
    loading,
    error,
  } = useQuestions();

  return (
    <div className="page">
      <div className="page-header">
        <h1>{title}</h1>
        {subtitle && (
          <p className="subtitle">
            {showCount && `${total} questions — `}
            {subtitle}
          </p>
        )}
      </div>

      <Filters
        search={search}
        category={category}
        difficulty={difficulty}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onDifficultyChange={setDifficulty}
      />

      {error && <p className="error">{error}</p>}

      {loading ? (
        <Spinner />
      ) : questions.length === 0 ? (
        <p className="empty">No questions found.</p>
      ) : (
        <div className="question-grid">
          {questions.map((q) => (
            <QuestionCard
              key={q._id}
              question={q}
              linkPrefix={linkPrefix}
              showActions={showActions}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}

      <Pagination page={page} pages={pages} onPageChange={setPage} />
    </div>
  );
}
