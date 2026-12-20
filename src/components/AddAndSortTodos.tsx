import axios from "axios";
import React, { useState } from "react";
import { TodoType, SortMode,AddAndSortTodosProps } from '../typeDefintions/Todos';

const AddAndSortTodos=({todos,setTodos,sortText, setSortText,sortCompletedFirst, setSortCompletedFirst}:AddAndSortTodosProps)=>{

    
      const [inputValue, setInputvalue] = useState<string>("");
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setInputvalue(event.target.value);
    };

      const handleAddTodo = async () => {
        if (inputValue.trim() !== "") {
          try {
            const response = await axios.post<TodoType>(`http://localhost:3001/todos`, {
              text: inputValue.trim(),
              completed: false,
            });
    
            setTodos((previousTodos) => [...previousTodos, response.data]);
            setInputvalue("");
    
          } catch (error) {
            console.error(`handleAddTodo Error catched: ${error}`);
          }
        }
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
      
   

          const handleSortCompletedFirst = () => {
            setSortCompletedFirst(!sortCompletedFirst);
          };
        
        
          const sortButtonText =
            sortText === SortMode.BY_ENTRY
              ? "Sorted by entry"
              : sortText === SortMode.TEXT_ASC
                ? "A to Z"
                : "Z to A";

            const disableSortByCompletionButton = todos.some((todo) => todo.completed);      
  
  return(<div>
        <h2>Todo List</h2>

        <div className="add-todo-container">
          <input
            className="todo-input"
            type="text"
            onChange={handleInputChange}
            value={inputValue}
          />

          <button
            className="add-update-todo"
            onClick={handleAddTodo}
          >
            Add
          </button>

          <button
            className="sort-by-text-button"
            onClick={handleSortByText}
          >
            {sortButtonText}
          </button>

          <button
            className="sort-completed-first-button"
            onClick={handleSortCompletedFirst}
            disabled={!disableSortByCompletionButton}
          >
            {sortCompletedFirst
              ? "Sort by completion ON"
              : "Sort by completion OFF"}
          </button>
        </div>
      </div>)

}

export default AddAndSortTodos;