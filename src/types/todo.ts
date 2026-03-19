/**
 * Todo item interface
 */
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

/**
 * Filter type for displaying todos
 */
export type FilterType = 'all' | 'active' | 'completed';

/**
 * Actions for the todo reducer
 */
export type TodoAction =
  | { type: 'ADD_TODO'; text: string }
  | { type: 'TOGGLE_TODO'; id: string }
  | { type: 'DELETE_TODO'; id: string }
  | { type: 'SET_FILTER'; filter: FilterType };
