import { useEffect, useState } from 'react';
import { getQuestions } from '../api/questions';

export default function useQuestions(limit = 12) {
  const [questions, setQuestions] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      setError('');
      getQuestions({
        search: search || undefined,
        category,
        difficulty,
        page,
        limit,
      })
        .then(({ data }) => {
          setQuestions(data.questions);
          setPages(data.pages);
          setTotal(data.total);
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, search ? 300 : 0);
    return () => clearTimeout(timer);
  }, [search, category, difficulty, page, limit]);

  useEffect(() => {
    setPage(1);
  }, [search, category, difficulty]);

  return {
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
  };
}
