import { createContext, useContext } from "react";

const FieldLabelContext = createContext<string | undefined>(undefined);

export const FieldLabelProvider = FieldLabelContext.Provider;

/**
 * Pour les contrôles dont l'élément focalisable est un div (Select, InputButton) :
 * label[for] ne peut pas le nommer, il faut un aria-labelledby.
 */
export function useFieldLabelId() {
  return useContext(FieldLabelContext);
}
