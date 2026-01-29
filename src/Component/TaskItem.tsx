import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Todo } from '../types/todo';

interface Props {
  todo: Todo;
  onComplete: () => void;
  onDelete: () => void;
}

export default function TaskItem({ todo, onComplete, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{todo.title}</Text>
      <View style={styles.actions}>
        {!todo.completed && (
          <Pressable onPress={onComplete}>
            <Text style={styles.done}>Done</Text>
          </Pressable>
        )}
        <Pressable onPress={onDelete}>
          <Text style={styles.delete}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: 'lightgrey',
    elevation: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 16,
  },
  done: {
    color: 'green',
    fontWeight: '600',
  },
  delete:{
    color:'red',
    fontWeight:'600'
  }
});
