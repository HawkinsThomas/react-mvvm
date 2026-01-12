import { createContext } from "react";
import { RootViewModel } from "../viewModels/RootViewModel";

export const TodoContext = createContext<RootViewModel | null>(null);
