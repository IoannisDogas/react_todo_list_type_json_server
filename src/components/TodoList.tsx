
import axios from "axios";
import React, { useEffect, useState } from "react";
import { TodoType, SortMode,TodoListProps } from '../typeDefintions/Todos';
import Modal from './reusableComponents/Modal';

type ModalMode = "delete" | "edit" | null;

const TodoList = ({todos,setTodos,sortText, sortCompletedFirst}:TodoListProps) => {

  const [editInputValue, setEditInputValue] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [todoToDelete, setTodoToDelete] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  const handleDeleteRequest = (id: number) => {
    setTodoToDelete(id);
    setModalMode("delete");
  };

  const handleConfirmDelete = async (): Promise<boolean> => {
    if (todoToDelete === null) return false;

    try {
      await axios.delete(`http://localhost:3001/todos/${todoToDelete}`);

      setTodos((previousTodos) =>
        previousTodos.filter((todo) => todo.id !== todoToDelete)
      );

      return true;

    } catch (error) {
      console.error(`handleDelete error: ${error}`);
      return false;
    }
  };

  const handleEditRequest = (id: number, text: string) => {
    setEditingId(id);
    setEditInputValue(text);
    setModalMode("edit");
  };

  const handleConfirmUpdate = async (): Promise<boolean> => {
    if (editingId === null || editInputValue.trim() === "") {
      return false;
    }

    const todo = todos.find((todo) => todo.id === editingId);

    if (!todo) return false;

    try {
      const response = await axios.put<TodoType>(
        `http://localhost:3001/todos/${editingId}`,
        {
          text: editInputValue.trim(),
          completed: todo.completed,
        }
      );

      setTodos((previousTodos) =>
        previousTodos.map((todo) =>
          todo.id === editingId
            ? { ...todo, ...response.data }
            : todo
        )
      );

      return true;

    } catch (error) {
      console.error(`handleUpdate error: ${error}`);
      return false;
    }
  };

  const handleCancelModal = () => {
    setModalMode(null);
    setTodoToDelete(null);
    setEditingId(null);
    setEditInputValue("");
  };


  const handleEditInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEditInputValue(event.target.value);
  };



  useEffect(() => {
     const fetchTodos = async () => {
    try {
      const response = await axios.get<TodoType[]>(`http://localhost:3001/todos`);
      setTodos(response.data);
    } catch (error) {
      console.log(`Catched error:${error}`);
    }
  };

  fetchTodos();
  }, [setTodos]);


  const handleComplete = async (id: number) => {
    const todo = todos.find((todo) => todo.id === id);

    if (!todo) {
      return;
    }

    try {
      await axios.patch(`http://localhost:3001/todos/${id}`, {
        completed: !todo.completed,
      });

      setTodos((previousTodos) =>
        previousTodos.map((todo) =>
          todo.id === id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      );

    } catch (error) {
      console.error(`handleComplete error: ${error}`);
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


  const completedFirst = [...sortTodosByText].sort((a, b) => {
    if (sortCompletedFirst) {
      return Number(b.completed) - Number(a.completed);
    } else {
      return Number(a.completed) - Number(b.completed);
    }
  });


  return (
    <>
      <ul className="todo-list">
        {todos.length > 0 &&
          completedFirst.map((todo) => {
            return (
              <li className="todo" key={todo.id}>
                <p className={`todo-text ${todo.completed ? 'todo-completed' : ''}`}>
                  {todo.text} {todo.completed ? <span className='check-mark'>&#10003;</span> : ''}
                </p>

                <div className="todo-buttons-container">
                  <button
                    className="edit-todo"
                    onClick={() => handleEditRequest(todo.id, todo.text)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-todo"
                    onClick={() => handleDeleteRequest(todo.id)}
                  >
                    Delete
                  </button>

                  <button
                    className="completed-todo"
                    onClick={() => handleComplete(todo.id)}
                  >
                    {todo.completed ? "Restart" : "Completed"}
                  </button>
                </div>
              </li>
            );
          })}
      </ul>

      {modalMode === "delete" && (
        <Modal
          title="Confirm deletion"
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelModal}
        >
          <p>Are you sure you want to delete this todo?</p>
        </Modal>
      )}

      {modalMode === "edit" && (
        <Modal
          title="Edit todo"
          confirmText="Save"
          cancelText="Cancel"
          onConfirm={handleConfirmUpdate}
          onCancel={handleCancelModal}
        >
          <input
            type="text"
            value={editInputValue}
            onChange={handleEditInputChange}
          />
        </Modal>
      )}
    </>
  );
};

export default TodoList;
