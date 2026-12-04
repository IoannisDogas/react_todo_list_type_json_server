import axios from "axios";
import React, { useEffect, useState } from "react";
import { TodoType, SortMode} from '../typeDefintions/Todos';
import './TodoList.css';
import ConfirmModal from './reusableComponents/ConfirmModal';

const TodoList = () => {

  const [inputValue, setInputvalue] = useState<string>("");
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [editingId, setEditingId] = useState<number|null>(null);
  const [sortText, setSortText] = useState<SortMode>(SortMode.BY_ENTRY);
  const [sortCompletedFirst, setSortCompletedFirst] = useState<boolean>(false);
  const [todoToDelete, setTodoToDelete] = useState<number | null>(null);


  const handleDeleteRequest = (id: number) => {
  setTodoToDelete(id);
};

const handleConfirmDelete = async () => {
  if (todoToDelete === null) return;

  try {
    await axios.delete(`http://localhost:3001/todos/${todoToDelete}`);

    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== todoToDelete)
    );

    setTodoToDelete(null);

  } catch (error) {
    console.error(`handleDelete error: ${error}`);
  }
};

const handleCancelDelete = () => {
  setTodoToDelete(null);
};


  const handleInputChange = (event:React.ChangeEvent<HTMLInputElement>) => {
    setInputvalue(event.target.value);
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get<TodoType[]>(`http://localhost:3001/todos`);
      setTodos(response.data);
    } catch (error) {
      console.log(`Catched error:${error}`);
    }
  };

  useEffect(() => {
 
    fetchTodos();
  }, []);

const disableSortByCompletionButton=todos.some((todo)=>todo.completed);


  const handleAddTodo = async () => {
    if (inputValue.trim() !== "") {
      try {
        const response = await axios.post<TodoType>(`http://localhost:3001/todos`, {
          text: inputValue,
          completed: false,
        });
        setTodos([...todos, response.data]);
        setInputvalue("");
      } catch (error) {
        console.error(`handleAddTodo Error catched: ${error}`);
      }
    }
  };

  const handleEdit = (id:number, text:string) => {
    setInputvalue(text);
    setEditingId(id);
  };

    const handleCancelEdit = () => {
    setInputvalue('');
    setEditingId(null);
  };

  const handleUpdate = async (id:number) => {
    if (inputValue.trim() !== "") {
      try {
        const response = await axios.put<TodoType>(`http://localhost:3001/todos/${id}`, {
          text: inputValue,
          completed: todos.find((todo) => todo.id === id)?.completed,
        });

        const updatedTodos = todos.map((todo) => {
          if (todo.id === id) {
            return { ...todo, ...response.data };
          }
          return todo;
        });
        setTodos(updatedTodos);
        setEditingId(null);
        setInputvalue("");
      } catch (error) {
        console.error(`handleUpdate error: ${error}`);
      }
    }
  };

  const handleDelete = async (id:number) => {
    await axios.delete(`http://localhost:3001/todos/${id}`);
    const updatedTodos = todos.filter((todo) => {
      return todo.id !== id;
    });
    setTodos(updatedTodos);

  };



  const handleComplete = async (id:number) => {
    const todo = todos.find((todo) => todo.id === id);

    if(!todo){
      return;
    }
    await axios.patch(`http://localhost:3001/todos/${id}`, {
      completed: !todo.completed,
    });

    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });

   
    setTodos(updatedTodos);
  };

  const handleSortByText = () => {
    if (sortText === SortMode.BY_ENTRY) {
      setSortText(SortMode.TEXT_ASC);
    } else if (sortText === SortMode.TEXT_ASC) {
      setSortText(SortMode.TEXT_DESC);
    } else if (sortText === SortMode.TEXT_DESC) {
      setSortText(SortMode.BY_ENTRY);
    }
  };
  const sortTodosByText = [...todos].sort((a, b) => {
    const todoA = a.text.toLowerCase();
    const todoB = b.text.toLowerCase();

    if (sortText === SortMode.TEXT_ASC) {
      return todoA.localeCompare(todoB);
    } else if (sortText === SortMode.TEXT_DESC) {
      return todoB.localeCompare(todoA);
    }
    return 0;
  });

  const handleSortCompletedFirst = () => {
    setSortCompletedFirst(!sortCompletedFirst);
  };
  const completedFirst = [...sortTodosByText].sort((a, b) => {
    if (sortCompletedFirst) {
      return Number(b.completed) - Number(a.completed);
    } else {
      return Number(a.completed) - Number(b.completed);
    }
  });

  const sortButtonText =
    sortText === SortMode.BY_ENTRY ? "Sort by entry" : sortText === SortMode.TEXT_ASC ? "Asc" : "Desc";
  return (
    <>
      <div>
        <h2>Todo List</h2>
        <div className="add-todo-container">
          <input className="todo-input" type="text" onChange={handleInputChange} value={inputValue} />
          <button className="add-update-todo"
            onClick={
              editingId === null ? handleAddTodo : () => handleUpdate(editingId)
            }>
            {editingId === null ? "Add" : "Update"}
          </button>
          <button className="sort-by-text-button" onClick={handleSortByText}>{sortButtonText}</button>
          <button className="sort-completed-first-button" onClick={handleSortCompletedFirst} disabled={!disableSortByCompletionButton}>
            {sortCompletedFirst
              ? "Sort by completion ON"
              : "Sort by completion OFF"}
          </button>
        </div>
      </div>
      <ul className="todo-list">
        {todos.length > 0 &&
          completedFirst.map((todo) => {
            return (
              <li className="todo"    
                key={todo.id}>
                <p className={`todo-text ${todo.completed?'todo-completed':''}`}>{todo.text} {todo.completed?<span className='check-mark'>&#10003;</span>:''}</p>
                <div className="todo-buttons-container">
                <button className="edit-todo" onClick={editingId===null?() => handleEdit(todo.id, todo.text) : handleCancelEdit}>
                 {editingId===todo.id?'Cancel':'Edit' }
                </button>
                <button className="delete-todo" onClick={() => handleDeleteRequest(todo.id)}> Delete </button>
                <button className="completed-todo" onClick={() => handleComplete(todo.id)}>
                  {todo.completed ? "Restart" : "Completed"}
                </button>
                </div>
              </li>
            );
          })}
      </ul>
      {todoToDelete !== null && (
  <ConfirmModal
    title="Confirm deletion"
    message="Are you sure you want to delete this todo?"
    confirmText="Delete"
    cancelText="Cancel"
    onConfirm={handleConfirmDelete}
    onCancel={handleCancelDelete}
  />
)}
    </>
  );
};

export default TodoList;
