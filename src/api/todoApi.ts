import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Todo } from '../types/todo';

export const todoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  tagTypes: ['Todos'],
  endpoints: builder => ({
    // get Todos
    getTodos: builder.query<Todo[], number>({
      query: limit => `/todos?_limit=${limit}`,
      providesTags: ['Todos'],
    }),

    // add todos
    addTodos: builder.mutation<Todo, { title: string }>({
      query: ({ title }) => ({
        url: '/todos',
        method: 'POST',
        body: {
          title,
          completed: false,
        },
      }),
      invalidatesTags: ['Todos'],
    }),

    //updateTodos
    updateTodos: builder.mutation<Todo, Todo>({
      query: todo => ({
        url: `/todos/${todo.id}`,
        method: 'PUT',
        body: {
          ...todo,
          completed: true,
        },
      }),
      invalidatesTags: ['Todos'],
    }),

    //deleteTodos

    deleteTodos: builder.mutation<number, number>({
      query: id => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useAddTodosMutation,
  useUpdateTodosMutation,
  useDeleteTodosMutation,
} = todoApi;
