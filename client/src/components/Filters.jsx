import { CATEGORIES, DIFFICULTIES } from '../constants';

export default function Filters({
  search,
  category,
  difficulty,
  onSearchChange,
  onCategoryChange,
  onDifficultyChange,
}) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search questions..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="input"
      />
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="select"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c === 'All' ? 'All categories' : c}
          </option>
        ))}
      </select>
      <select
        value={difficulty}
        onChange={(e) => onDifficultyChange(e.target.value)}
        className="select"
      >
        {DIFFICULTIES.map((d) => (
          <option key={d} value={d}>
            {d === 'All' ? 'All difficulties' : d}
          </option>
        ))}
      </select>
    </div>
  );
}
