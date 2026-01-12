import { TodoModel } from "./TodoViewModel";
import { BaseViewModel } from "./BaseViewModel";

export interface IRootViewModelProps {
  todos: TodoModel[];
}

export class RootViewModel extends BaseViewModel<IRootViewModelProps> {
  private todos: TodoModel[] = [];

  addTodo = (title: string) => {
    const todo = new TodoModel(this, title);
    this.todos.push(todo);
    this.notify();
  };

  deleteTodo = (todoToDelete: TodoModel) => {
    this.todos = this.todos.filter((todo) => todo !== todoToDelete);
    this.notify();
  };

  cloneState = () => {
    return { todos: this.todos };
  };
}
