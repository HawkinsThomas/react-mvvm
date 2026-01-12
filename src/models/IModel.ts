export interface IModel<TModel> {
  getSnapshot: () => TModel;
}
