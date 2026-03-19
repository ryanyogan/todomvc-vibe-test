import type { FilterType } from '../types/todo';

interface FooterProps {
  activeCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

/**
 * Footer with item count and filter buttons
 */
export function Footer({ activeCount, filter, onFilterChange }: FooterProps) {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> {activeCount === 1 ? 'item' : 'items'} left
      </span>
      <ul className="filters">
        <li>
          <a
            href="#/"
            className={filter === 'all' ? 'selected' : ''}
            onClick={(e) => {
              e.preventDefault();
              onFilterChange('all');
            }}
          >
            All
          </a>
        </li>
        <li>
          <a
            href="#/active"
            className={filter === 'active' ? 'selected' : ''}
            onClick={(e) => {
              e.preventDefault();
              onFilterChange('active');
            }}
          >
            Active
          </a>
        </li>
        <li>
          <a
            href="#/completed"
            className={filter === 'completed' ? 'selected' : ''}
            onClick={(e) => {
              e.preventDefault();
              onFilterChange('completed');
            }}
          >
            Completed
          </a>
        </li>
      </ul>
    </footer>
  );
}
