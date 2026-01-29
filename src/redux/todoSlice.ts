import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo } from '../types/todo';

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: [],
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    
    setTodos(state, action: PayloadAction<Todo[]>) {
      if (state.todos.length === 0) {
        state.todos = action.payload;
      }
    },

    addTodo(state, action: PayloadAction<Todo>) {
      state.todos.unshift(action.payload);
    },

    toggleTodo(state, action: PayloadAction<number>) {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    deleteTodo(state, action: PayloadAction<number>) {
      state.todos = state.todos.filter(
        t => t.id !== action.payload,
      );
    },
  },
});

export const {
  setTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
} = todoSlice.actions;

export default todoSlice.reducer;
