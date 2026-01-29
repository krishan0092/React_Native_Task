
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TodoListScreen from '../Screens/TodoListScreen';
import AddTodoScreen from '../Screens/AddTodoScreen';


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
        
      <Stack.Screen name="AddTodos" component={AddTodoScreen} />
      <Stack.Screen name="Todos" component={TodoListScreen} />
    </Stack.Navigator>
  );
}
