import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TaskItem from '../Component/TaskItem';
import {
  useDeleteTodosMutation,
  useGetTodosQuery,
  useUpdateTodosMutation,
} from '../api/todoApi';
import { RootState } from '../redux/store';
import { deleteTodo, toggleTodo } from '../redux/todoSlice';

const Limit = 10;

export default function TodoListScreen() {
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(Limit);

  const localTodos = useSelector((state: RootState) => state.todo.todos);

  const {
    data: apiTodos = [],
    isLoading,
    isError,
    isFetching,
  } = useGetTodosQuery(limit);

  const [updateTodoAPI] = useUpdateTodosMutation();
  const [deleteTodoAPI] = useDeleteTodosMutation();

  const dispatch = useDispatch();
  const mergedTodos = [
    ...localTodos,
    ...apiTodos.filter(
      apiTodo => !localTodos.some(local => local.id === apiTodo.id),
    ),
  ];

  const filtered = mergedTodos.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()),
  );

  const loadMore = () => {
    if (!isFetching) {
      setLimit(prev => prev + Limit);
    }
  };

  if (isLoading) return <ActivityIndicator color="blue" />;
  if (isError)
    return <Text style={styles.failedText}>Failed to load Task</Text>;

  const handleDone = async (todo: any) => {
    dispatch(toggleTodo(todo.id));
    try {
      await updateTodoAPI(todo).unwrap();
    } catch (err) {
      console.log('done err', err);
    }
  };

  const handleDelete = async (id: number) => {
    dispatch(deleteTodo(id));

    try {
      await deleteTodoAPI(id).unwrap();
    } catch (err) {
      console.log('delete err', err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Task Title"
        placeholderTextColor={'grey'}
        value={search}
        onChangeText={setSearch}
        style={styles.inputStyle}
      />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            todo={item}
            onComplete={() => handleDone(item)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.6}
        ListFooterComponent={
          isFetching ? <ActivityIndicator color="blue" /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  inputStyle: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    color: 'black',
  },
  failedText: {
    color: 'black',
    fontSize: 18,
    fontWeight: '700',
  },
});
