import { useState } from 'react';
import { TodoType,SortMode } from '../src/typeDefintions/Todos'
import './App.css';
import AddAndSortTodos from './components/AddAndSortTodos';
import TodoList from './components/TodoList';

const App=()=>{

  const [todos, setTodos] = useState<TodoType[]>([]);
  const [sortText, setSortText] = useState<SortMode>(SortMode.BY_ENTRY);
    const [sortCompletedFirst, setSortCompletedFirst] = useState<boolean>(false);

  return(
<div>
  <AddAndSortTodos todos={todos} setTodos={setTodos} sortText={sortText} setSortText={setSortText} sortCompletedFirst={sortCompletedFirst} setSortCompletedFirst={setSortCompletedFirst}/>
  <TodoList todos={todos} setTodos={setTodos} sortText={sortText} sortCompletedFirst={sortCompletedFirst}/>
</div>
  );

};

export default App;