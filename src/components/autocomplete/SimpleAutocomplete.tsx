import { useRef, useState } from "react";
import type { AutocompleteProps } from "./Autocomplete";
import { Autocomplete } from "./Autocomplete";
import type { Option, OptionLike } from "../select-legacy";
import { useIsomorphicLayoutEffect } from "../../hooks";
import { getOptionLabel } from "./util";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Props<O extends OptionLike = Option> extends Omit<
  AutocompleteProps<O>,
  "searchValue" | "onChangeSearchValue" | "loading" | "clearSearchButton" | "selectOnFocus"
> {}

export function SimpleAutocomplete<O extends OptionLike = Option>({
  options,
  selection = null,
  onChangeSelection,
  ...rest
}: Props<O>) {
  const [searchValue, setSearchValue] = useState(selection ? getOptionLabel(selection) : "");

  const searchValueRef = useRef(searchValue);
  searchValueRef.current = searchValue;

  const inputRef = useRef<HTMLInputElement>(null!);

  // side effect, update the searchValue <input /> value when
  // selection come from outside
  useIsomorphicLayoutEffect(() => {
    if (selection === null) {
      if (document.activeElement !== inputRef.current) {
        setSearchValue("");
      }
      return;
    }

    // we need the fresh value of searchValue but we don't
    // want searchValue as useEffect dependency
    const selectionLabel = getOptionLabel(selection);
    if (searchValueRef.current !== getOptionLabel(selection)) {
      setSearchValue(selectionLabel);
    }
  }, [selection, setSearchValue]);

  const filteredOptions =
    selection !== null
      ? []
      : options.filter((option) => {
          const optionLabel = getOptionLabel(option);
          return optionLabel.toLowerCase().startsWith(searchValue.toLowerCase());
        });

  return (
    <Autocomplete
      ref={inputRef}
      searchValue={searchValue}
      onChangeSearchValue={setSearchValue}
      selection={selection}
      onChangeSelection={onChangeSelection}
      options={filteredOptions}
      {...rest}
    />
  );
}
