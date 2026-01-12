import { createContext } from "react";
import { RootViewModel } from "../viewModels/RootViewModel";

export const RootStoreContext = createContext<RootViewModel | null>(null);
