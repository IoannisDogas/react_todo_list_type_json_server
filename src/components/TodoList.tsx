import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [editingIndex, setEditingIndex] = useState<number>(-1);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('http://localhost:3001/todos'); // Replace with your API endpoint
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const addTodo = async () => {
    if (inputValue.trim() !== '') {
      try {
        const response = await axios.post('http://localhost:3001/todos', {
          text: inputValue,
          completed: false,
        }); // Replace with your API endpoint
        setTodos([...todos, response.data]);
        setInputValue('');
      } catch (error) {
        console.error('Error adding todo:', error);
      }
    }
  };

  const updateTodo = async () => {
    if (inputValue.trim() !== '') {
      try {
        const updatedTodo = { ...todos[editingIndex], text: inputValue };
        await axios.put(`http://localhost:3001/todos/${updatedTodo.id}`, updatedTodo); // Replace with your API endpoint
        const updatedTodos = todos.map((todo, index) =>
          index === editingIndex ? updatedTodo : todo
        );
        setTodos(updatedTodos);
        setInputValue('');
        setEditingIndex(-1);
      } catch (error) {
        console.error('Error updating todo:', error);
      }
    }
  };

  const deleteTodo = async (index: number) => {
    const todoToDelete = todos[index];
    try {
      await axios.delete(`http://localhost:3001/todos/${todoToDelete.id}`); // Replace with your API endpoint
      const updatedTodos = todos.filter((_, i) => i !== index);
      setTodos(updatedTodos);
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const completeTodo = async (index: number) => {
    const todoToComplete = todos[index];
    try {
      const updatedTodo = { ...todoToComplete, completed: !todoToComplete.completed };
      await axios.put(`http://localhost:3001/todos/${updatedTodo.id}`, updatedTodo); // Replace with your API endpoint
      const updatedTodos = todos.map((todo, i) =>
        i === index ? updatedTodo : todo
      );
      setTodos(updatedTodos);
    } catch (error) {
      console.error('Error completing todo:', error);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleAddTodo = () => {
    if (editingIndex === -1) {
      addTodo();
    } else {
      updateTodo();
    }
  };

  const handleDeleteTodo = (index: number) => {
    deleteTodo(index);
  };

  const handleEditTodo = (index: number) => {
    const todoToEdit = todos[index
    ];
    setInputValue(todoToEdit.text);
    setEditingIndex(index);
    };
    
    const handleCompleteTodo = (index: number) => {
    completeTodo(index);
    };
    
    return (
    <div>
    <h2>TODO List</h2>
    <input
         type="text"
         value={inputValue}
         onChange={handleInputChange}
         placeholder="Enter a new todo"
       />
    <button onClick={handleAddTodo}>
    {editingIndex === -1 ? 'Add' : 'Update'}
    </button>
    <ul>
    {todos.map((todo, index) => (
    <li
    key={todo.id}
    style={{
    textDecoration: todo.completed ? 'line-through' : 'none',
    }}
    >
    {todo.text}
    <button onClick={() => handleDeleteTodo(index)}>Delete</button>
    <button onClick={() => handleEditTodo(index)}>Edit</button>
    <button onClick={() => handleCompleteTodo(index)}>
    {todo.completed ? 'Undo' : 'Complete'}
    </button>
    </li>
    ))}
    </ul>
    </div>
    );
    };
    
    export default TodoList;