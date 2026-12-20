import { Dispatch, SetStateAction } from "react";

export interface TodoType {
  id: number;
  text: string;
  completed: boolean;
}

export enum SortMode {
  TEXT_ASC = "asc",
  TEXT_DESC = "desc",
  BY_ENTRY = "by_entry"
}

export interface TodoListProps {
  todos: TodoType[];
  setTodos: Dispatch<SetStateAction<TodoType[]>>;
  sortText: SortMode;
  sortCompletedFirst: boolean;
}

export interface AddAndSortTodosProps {
  todos: TodoType[];
  setTodos: Dispatch<SetStateAction<TodoType[]>>;
  sortText: SortMode;
  setSortText: Dispatch<SetStateAction<SortMode>>;
  sortCompletedFirst: boolean;
  setSortCompletedFirst: Dispatch<SetStateAction<boolean>>;
}