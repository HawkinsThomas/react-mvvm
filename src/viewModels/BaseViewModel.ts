export abstract class BaseViewModel<TViewModel> {
  private listeners = new Set<() => void>();
  private cachedSnapshot: TViewModel | null = null;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  protected notify() {
    this.cachedSnapshot = null;
    this.listeners.forEach((l) => l());
  }

  abstract cloneState(): TViewModel;

  getSnapshot = (): TViewModel => {
    if (this.cachedSnapshot === null) {
      this.cachedSnapshot = this.cloneState();
    }
    return this.cachedSnapshot;
  };
}
