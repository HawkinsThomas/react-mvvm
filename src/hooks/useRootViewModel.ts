import { useSyncExternalStore, useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";

export const useRootViewModel = () => {
  const rootViewModel = useContext(TodoContext);

  if (!rootViewModel) {
    throw new Error(
      "useRootViewModel must be used within a TodoContext.Provider"
    );
  }

  const state = useSyncExternalStore(
    rootViewModel.subscribe,
    rootViewModel?.getSnapshot
  );
  return { state, rootViewModel };
};
