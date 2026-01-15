import type { ReactNode } from "react";
import { ItemsContext } from "./ItemsContext";

export const ItemsProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ItemsContext.Provider value={{ featureName: "items" }}>
      {children}
    </ItemsContext.Provider>
  );
};
