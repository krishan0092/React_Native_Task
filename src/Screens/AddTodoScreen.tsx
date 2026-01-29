import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import PrimaryButton from '../Component/PrimaryButton';
import { useAddTodosMutation } from '../api/todoApi';
import { navigate } from '../Services/NavigationService';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/todoSlice';

export default function AddTodoScreen() {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();

  const [addTodoApi, { isLoading }] = useAddTodosMutation();

  const submit = async () => {
    if (!title.trim()) return;

    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
    };

    dispatch(addTodo(newTodo));

    try {
      await addTodoApi({ title }).unwrap();
    } catch (e) {
      console.log(e);
    }
    setTitle('');
    navigate('Todos');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
        style={styles.inputStyle}
        placeholderTextColor={'grey'}
      />

      <PrimaryButton
        title="Save Task"
        onPress={submit}
        loading={isLoading}
        disabled={!title.trim()}
      />
      <TouchableOpacity onPress={() => navigate('Todos')} style={styles.Button}>
        <Text style={styles.text}>View Todos</Text>
      </TouchableOpacity>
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
  Button: {
    height: 54,
    borderColor: 'blue',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 1,
  },

  text: {
    color: 'blue',
    fontSize: 16,
    fontWeight: '600',
  },
});
