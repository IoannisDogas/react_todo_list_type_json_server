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


//// id solution //////////////////////////////////////////////////////////////////

// import axios from 'axios';
// import React, { useState, useEffect } from 'react';

// interface TodoType {
//   id: number;
//   text: string;
//   completed: boolean;
// }

// const TodoList = () => {
//   const [inputValue, setInputValue] = useState<string>('');
//   const [todos, setTodos] = useState<TodoType[]>([]);
//   const [editingId, setEditingId] = useState<number | null>(null); 

//   const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setInputValue(event.target.value);
//   };

//   const fetchTodos = async () => {
//     try {
//       const response = await axios.get('http://localhost:3001/todos');
//       setTodos(response.data);
//     } catch (error) {
//       console.log('error: ', error);
//     }
//   };

//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   const handleAddTodo = async () => {
//     if (inputValue.trim() !== '') {
//       try {
//         const response = await axios.post(`http://localhost:3001/todos`, {
//           text: inputValue,
//           completed: false,
//         });
//         setTodos([...todos, response.data]);
//       } catch (error) {
//         console.log('error', error);
//       }
//       setInputValue('');
//     }
//   };

//   const handleDelete = async (id: number) => {
//     try {
//       await axios.delete(`http://localhost:3001/todos/${id}`);

//       const updatedTodos = todos.filter((todo) => {
//         return todo.id !== id;
//       });
//       setTodos(updatedTodos);
//     } catch (error) {
//       console.log('error', error);
//     }
//   };

//   const handleEdit = async (id: number, text: string) => {
//     try {
//       const response = await axios.put(`http://localhost:3001/todos/${id}`, {
//         text,
//         completed:todos.find((todo)=>todo.id===id)?.completed
//       });

//       const updatedTodos = todos.map((todo) => {
//         if (todo.id === id) {
//           return { ...todo, ...response.data };
//         }
//         return todo;
//       });
//       setTodos(updatedTodos);
//     } catch (error) {
//       console.log('error', error);
//     }
//   };

//   const handleUpdate = (id: number) => {
//     if (inputValue.trim() !== '') {
//       handleEdit(id, inputValue);
//       setInputValue('');
//       setEditingId(null);
//     }
//   };

//   const handleEditClick = (id: number, text: string) => {
//     setInputValue(text);
//     setEditingId(id);
//   };

//   const handleComplete = (id: number) => {
//     const updatedTodos = todos.map((todo) => {
//       if (todo.id === id) {
//         return { ...todo, completed: !todo.completed };
//       }
//       return todo;
//     });
//     setTodos(updatedTodos);
//   };

//   const output = todos.map((todo) => {
//     return (
//       <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
//         {todo.text}
//         <button onClick={() => handleDelete(todo.id)}>Delete</button>
//         <button onClick={() => handleEditClick(todo.id, todo.text)}>Edit</button>
//         <button onClick={() => handleComplete(todo.id)}>{todo.completed ? 'Undo' : 'Completed'}</button>
//       </li>
//     );
//   });

//   return (
//     <div>
//       <h2>Todo List</h2>
//       <input value={inputValue} onChange={handleInputChange} />
//       <button onClick={editingId !== null ? () => handleUpdate(editingId) : handleAddTodo}>
//         {editingId !== null ? 'Update' : 'Add'}
//       </button>
//       <ul>{output}</ul>
//     </div>
//   );
// };

// export default TodoList;



////  index solution /////////////////////////////////////////////////////////////

//     import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// interface Todo {
//   id: number;
//   text: string;
//   completed: boolean;
// }

// const TodoList: React.FC = () => {
//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [inputValue, setInputValue] = useState<string>('');
//   const [editingIndex, setEditingIndex] = useState<number>(-1);

//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   const fetchTodos = async () => {
//     try {
//       const response = await axios.get('http://localhost:3001/todos'); // Replace with your API endpoint
//       setTodos(response.data);
//     } catch (error) {
//       console.error('Error fetching todos:', error);
//     }
//   };

//   const addTodo = async () => {
//     if (inputValue.trim() !== '') {
//       try {
//         const response = await axios.post('http://localhost:3001/todos', {
//           text: inputValue,
//           completed: false,
//         }); // Replace with your API endpoint
//         setTodos([...todos, response.data]);
//         setInputValue('');
//       } catch (error) {
//         console.error('Error adding todo:', error);
//       }
//     }
//   };

//   const updateTodo = async () => {
//     if (inputValue.trim() !== '') {
//       try {
//         const updatedTodo = { ...todos[editingIndex], text: inputValue };
//         await axios.put(`http://localhost:3001/todos/${updatedTodo.id}`, updatedTodo); // Replace with your API endpoint
//         const updatedTodos = todos.map((todo, index) =>
//           index === editingIndex ? updatedTodo : todo
//         );
//         setTodos(updatedTodos);
//         setInputValue('');
//         setEditingIndex(-1);
//       } catch (error) {
//         console.error('Error updating todo:', error);
//       }
//     }
//   };

//   const deleteTodo = async (index: number) => {
//     const todoToDelete = todos[index];
//     try {
//       await axios.delete(`http://localhost:3001/todos/${todoToDelete.id}`); // Replace with your API endpoint
//       const updatedTodos = todos.filter((_, i) => i !== index);
//       setTodos(updatedTodos);
//     } catch (error) {
//       console.error('Error deleting todo:', error);
//     }
//   };

//   const completeTodo = async (index: number) => {
//     const todoToComplete = todos[index];
//     try {
//       const updatedTodo = { ...todoToComplete, completed: !todoToComplete.completed };
//       await axios.put(`http://localhost:3001/todos/${updatedTodo.id}`, updatedTodo); // Replace with your API endpoint
//       const updatedTodos = todos.map((todo, i) =>
//         i === index ? updatedTodo : todo
//       );
//       setTodos(updatedTodos);
//     } catch (error) {
//       console.error('Error completing todo:', error);
//     }
//   };

//   const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setInputValue(event.target.value);
//   };

//   const handleAddTodo = () => {
//     if (editingIndex === -1) {
//       addTodo();
//     } else {
//       updateTodo();
//     }
//   };

//   const handleDeleteTodo = (index: number) => {
//     deleteTodo(index);
//   };

//   const handleEditTodo = (index: number) => {
//     const todoToEdit = todos[index
//     ];
//     setInputValue(todoToEdit.text);
//     setEditingIndex(index);
//     };
    
//     const handleCompleteTodo = (index: number) => {
//     completeTodo(index);
//     };
    
//     return (
//     <div>
//     <h2>TODO List</h2>
//     <input
//          type="text"
//          value={inputValue}
//          onChange={handleInputChange}
//          placeholder="Enter a new todo"
//        />
//     <button onClick={handleAddTodo}>
//     {editingIndex === -1 ? 'Add' : 'Update'}
//     </button>
//     <ul>
//     {todos.map((todo, index) => (
//     <li
//     key={todo.id}
//     style={{
//     textDecoration: todo.completed ? 'line-through' : 'none',
//     }}
//     >
//     {todo.text}
//     <button onClick={() => handleDeleteTodo(index)}>Delete</button>
//     <button onClick={() => handleEditTodo(index)}>Edit</button>
//     <button onClick={() => handleCompleteTodo(index)}>
//     {todo.completed ? 'Undo' : 'Complete'}
//     </button>
//     </li>
//     ))}
//     </ul>
//     </div>
//     );
//     };
    
//     export default TodoList;