import axios from "axios";
import { useEffect, useState } from "react";

const TodoList = () => {
  const TEXT_ASC = "asc";
  const TEXT_DESC = "desc";
  const BY_ENTRY = "by_entry";

  const [inputValue, setInputvalue] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [sortText, setSortText] = useState(BY_ENTRY);
  const [sortCompletedFirst, setSortCompletedFirst] = useState(false);

  const handleInputChange = (event) => {
    setInputvalue(event.target.value);
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/todos`);
      setTodos(response.data);
    } catch (error) {
      console.log(`Catched error:${error}`);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (inputValue.trim() !== "") {
      try {
        const response = await axios.post(`http://localhost:3001/todos`, {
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

  const handleEdit = (id, text) => {
    setInputvalue(text);
    setEditingId(id);
  };

  const handleUpdate = async (id) => {
    if (inputValue.trim() !== "") {
      try {
        const response = await axios.put(`http://localhost:3001/todos/${id}`, {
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

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3001/todos/${id}`);
    const updatedTodos = todos.filter((todo) => {
      return todo.id !== id;
    });
    setTodos(updatedTodos);
  };

  const handleComplete = async (id) => {
    const todo = todos.find((todo) => todo.id === id);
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
    if (sortText === BY_ENTRY) {
      setSortText(TEXT_ASC);
    } else if (sortText === TEXT_ASC) {
      setSortText(TEXT_DESC);
    } else if (sortText === TEXT_DESC) {
      setSortText(BY_ENTRY);
    }
  };
  const sortTodosByText = [...todos].sort((a, b) => {
    const todoA = a.text.toLowerCase();
    const todoB = b.text.toLowerCase();

    if (sortText === TEXT_ASC) {
      return todoA.localeCompare(todoB);
    } else if (sortText === TEXT_DESC) {
      return todoB.localeCompare(todoA);
    }
    return 0;
  });

  const handleSortCompletedFirst = () => {
    setSortCompletedFirst(!sortCompletedFirst);
  };
  const completedFirst = [...sortTodosByText].sort((a, b) => {
    if (sortCompletedFirst) {
      return b.completed - a.completed;
    } else {
      return a.completed - b.completed;
    }
    // if (sortCompletedFirst) {
    //   return a.completed === b.completed ? 0 : a.completed ? 1 : -1;
    // } else {
    //   return a.completed === b.completed ? 0 : a.completed ? -1 : 1;
    // }
  });

  const sortButtonText =
    sortText === BY_ENTRY ? "By entry" : sortText === TEXT_ASC ? "Asc" : "Desc";
  return (
    <>
      <div>
        <h2>Todo List</h2>
        <div>
          <input type="text" onChange={handleInputChange} value={inputValue} />
          <button
            onClick={
              editingId === null ? handleAddTodo : () => handleUpdate(editingId)
            }>
            {editingId === null ? "Add" : "Update"}
          </button>
          <button onClick={handleSortByText}>{sortButtonText}</button>
          <button onClick={handleSortCompletedFirst}>
            {sortCompletedFirst
              ? "Sort by completion ON"
              : "Sort by completion OFF"}
          </button>
        </div>
      </div>
      <ul>
        {todos.length > 0 &&
          completedFirst.map((todo) => {
            return (
              <li
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
                key={todo.id}>
                {todo.text}{" "}
                <button onClick={() => handleEdit(todo.id, todo.text)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(todo.id)}>Delete</button>
                <button onClick={() => handleComplete(todo.id)}>
                  {todo.completed ? "Undo" : "Completed"}
                </button>
              </li>
            );
          })}
      </ul>
    </>
  );
};

export default TodoList;
