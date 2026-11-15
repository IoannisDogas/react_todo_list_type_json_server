export interface TodoType {
  id: number;
  text: string;
  completed: boolean;
}

export enum SortMode{
  TEXT_ASC = "asc",
  TEXT_DESC = "desc",
  BY_ENTRY = "by_entry"
}
