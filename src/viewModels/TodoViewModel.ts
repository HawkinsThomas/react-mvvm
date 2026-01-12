import { BaseViewModel } from "./BaseViewModel";
import type { RootViewModel } from "./RootViewModel";

export interface ITodoModel {
  title: string;
  complete: boolean;
}
export class TodoModel extends BaseViewModel<ITodoModel> {
  title: string;
  complete: boolean;
  root: RootViewModel;

  constructor(root: RootViewModel, title: string, complete: boolean = false) {
    super();
    this.title = title;
    this.complete = complete;
    this.root = root;
  }

  destroy() {
    this.root.deleteTodo(this);
  }

  setTitle(title: string) {
    this.title = title;
    this.notify();
  }

  setComplete(complete: boolean) {
    this.complete = complete;
    this.notify();
  }

  cloneState(): ITodoModel {
    return {
      title: this.title,
      complete: this.complete,
    };
  }
}
