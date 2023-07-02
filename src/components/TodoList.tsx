import axios from 'axios';
import React, { useState, useEffect } from 'react';

interface TodoType {
  id: number;
  text: string;
  completed: boolean;
}

const TodoList = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null); 

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get('http://localhost:3001/todos');
      setTodos(response.data);
    } catch (error) {
      console.log('error: ', error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (inputValue.trim() !== '') {
      try {
        const response = await axios.post(`http://localhost:3001/todos`, {
          text: inputValue,
          completed: false,
        });
        setTodos([...todos, response.data]);
      } catch (error) {
        console.log('error', error);
      }
      setInputValue('');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3001/todos/${id}`);

      const updatedTodos = todos.filter((todo) => {
        return todo.id !== id;
      });
      setTodos(updatedTodos);
    } catch (error) {
      console.log('error', error);
    }
  };

const handleEdit=async(id:number)=>{
    if(inputValue.trim()!==''){
        const response=await axios.put(`http://localhost:3001/todos/${id}`,{
            text:inputValue,
            completed:todos.find((todo)=>todo.id===id)?.completed
        });
const updatedTodos=todos.map((todo)=>{
if(todo.id===id){
    return{...todo,...response.data};
}
return todo;
});
setTodos(updatedTodos);
    }
};


const handleUpdate=(id:number)=>{
handleEdit(id);
setEditingId(null);
setInputValue('');
};

const handleEditClick=(id:number, text:string)=>{
setEditingId(id);
setInputValue(text);
};

  const handleComplete = (id: number) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  const output = todos.map((todo) => {
    return (
      <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
        <button onClick={() => handleDelete(todo.id)}>Delete</button>
        <button onClick={() => handleEditClick(todo.id, todo.text)}>Edit</button>
        <button onClick={() => handleComplete(todo.id)}>{todo.completed ? 'Undo' : 'Completed'}</button>
      </li>
    );
  });

  return (
    <div>
      <h2>Todo List</h2>
      <input value={inputValue} onChange={handleInputChange} />
      <button onClick={editingId !== null ? () => handleUpdate(editingId) : handleAddTodo}>
        {editingId !== null ? 'Update' : 'Add'}
      </button>
      <ul>{output}</ul>
    </div>
  );
};

export default TodoList;