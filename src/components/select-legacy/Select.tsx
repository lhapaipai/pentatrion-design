import type { ChangeEvent, ComponentProps, ReactNode, RefObject } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Placement } from "@floating-ui/react";
import {
  FloatingFocusManager,
  FloatingList,
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  size as floatingUiSize,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useMergeRefs,
  useRole,
  useTypeahead,
} from "@floating-ui/react";
import type { SelectSelectionProps } from "./SelectSelection";
import { SelectSelection } from "./SelectSelection";
import { SelectContext } from "./useSelectContext";

import type { Option } from "./interface";
import clsx from "clsx";
import { Input, sizeVariant } from "../fields/text/Input";
import { Button } from "../button/Button";
import { Dialog } from "../dialog/Dialog";
import { useTranslate } from "../i18n";
import type { ThemeColor } from "../../types";

// readonly string[] -> nécessaire uniquement pour @conform-to/react
// voir getSelectProps()
// src/components/form/form.stories.tsx
export type SelectValue = number | string | readonly string[] | null;
type SelectChangeEventLike = {
  target: {
    type: "select-one";
    value: SelectValue;
    name: string;
  };
};

export type SelectProps<O extends Option = Option> = {
  variant?: "normal" | "ghost";
  showArrow?: boolean;
  selectionClassName?: string;
  dialogClassName?: string;
  width?: number | string;
  floatingMinWidth?: number;
  placement?: Placement;
  options: O[];
  color?: ThemeColor;
  size?: "small" | "medium" | "large" | "custom";
  placeholder?: string;
  getSearchableValue?: (matchReg: RegExp, option: O) => string;
  searchable?: boolean;
  selectOptionComponent?: (props: O) => ReactNode;
  selectSelectionComponent?: (props: SelectSelectionProps<O>) => ReactNode;
  defaultValue?: SelectValue;
  value?: SelectValue;
  onChange?: ((e: SelectChangeEventLike) => void) | null;
  zIndex?: number;
  ref?: RefObject<HTMLDivElement>;
} & Omit<ComponentProps<"select">, "onChange" | "value" | "defaultValue" | "multiple" | "size">;

function defaultGetSearchableValue(matchReg: RegExp, option: Option) {
  return matchReg.test(option.label.toLowerCase().trim());
}

export function SelectLegacy<O extends Option>({
  id,
  variant = "normal",
  disabled = false,
  showArrow = true,
  selectionClassName,
  dialogClassName,
  width = "100%",
  floatingMinWidth = 130,
  placement = "bottom",
  searchable = false,
  required = true,
  defaultValue,
  name = "",
  value: controlledValue,
  onChange = null,
  placeholder = "Select ...",
  getSearchableValue,
  selectSelectionComponent: SelectSelectionCustomComponent,
  selectOptionComponent: SelectOptionCustomComponent,
  options = [],
  zIndex,
  color = "yellow",
  size = "medium",
  ref,
  onFocus,
  onBlur,
}: SelectProps<O>) {
  const translate = useTranslate();
  const isControlled = typeof controlledValue !== "undefined";
  const divSelectionRef = useRef<HTMLDivElement>(null!);

  const [uncontrolledSelectedIndex, setUncontrolledSelectedIndex] = useState<number | null>(() => {
    if (typeof defaultValue === "undefined") {
      return null;
    }
    const pos = options.findIndex((o) => o.value === defaultValue);
    return pos !== -1 ? pos : null;
  });
  const [search, setSearch] = useState("");

  const filteredOptions = useMemo(
    () =>
      options.filter((option) => {
        if (!searchable || search.trim() === "") {
          return true;
        }
        const fn = getSearchableValue ?? defaultGetSearchableValue;
        const matchReg = new RegExp(search.toLowerCase().trim());
        return fn(matchReg, option);
      }),
    [searchable, search, getSearchableValue, options],
  );

  let selectedIndex: number | null = null;
  if (isControlled) {
    if (controlledValue !== null) {
      const pos = filteredOptions.findIndex((o) => o.value === controlledValue);
      if (pos !== -1) {
        selectedIndex = pos;
      }
    }
  } else {
    selectedIndex = uncontrolledSelectedIndex;
  }

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [searchHasFocus, setSearchHasFocus] = useState(false);

  const SelectSelectionComponent = SelectSelectionCustomComponent ?? SelectSelection;

  function handleSearchChange(e: ChangeEvent<HTMLInputElement>) {
    setActiveIndex(null);
    setSearch(e.target.value);
  }

  const { refs, floatingStyles, context } = useFloating({
    placement,
    open: isOpen,
    onOpenChange: setIsOpen,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(5),
      flip({ padding: 10 }),
      floatingUiSize({
        apply({ rects, elements, availableHeight }) {
          Object.assign(elements.floating.style, {
            width: `${Math.max(floatingMinWidth, rects.reference.width)}px`,
          });
          const firstChild = elements.floating.firstElementChild as HTMLElement;
          if (firstChild) {
            firstChild.style.maxHeight = `${Math.min(availableHeight, 300)}px`;
          }
        },
        padding: 10,
      }),
    ],
  });

  const mergedRef = useMergeRefs([refs.setReference, ref, divSelectionRef]);

  const listRef = useRef<Array<HTMLElement | null>>([]);
  const labelsRef = useRef<Array<string | null>>([]);
  const isTypingRef = useRef(false);

  const click = useClick(context, { event: "mousedown" });
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "listbox" });
  const listNav = useListNavigation(context, {
    listRef,
    activeIndex,
    focusItemOnHover: searchable ? false : true,
    selectedIndex,
    onNavigate: setActiveIndex,
    loop: true,
  });

  const typeahead = useTypeahead(context, {
    enabled: !searchHasFocus,
    listRef: labelsRef,
    activeIndex,
    selectedIndex,
    onMatch: isOpen ? setActiveIndex : undefined,
    onTypingChange(isTyping) {
      isTypingRef.current = isTyping;
    },
  });

  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    listNav,
    typeahead,
    click,
    dismiss,
    role,
  ]);

  useEffect(() => {
    if (SelectOptionCustomComponent) {
      return;
    }
    filteredOptions.map((option, i) => {
      labelsRef.current[i] = option.label;
    });
  }, [search, filteredOptions, SelectOptionCustomComponent]);

  const handleSelect = useCallback(
    (index: number | null) => {
      setIsOpen(false);
      setSearch("");

      const event: SelectChangeEventLike = {
        target: {
          type: "select-one",
          name,
          value: index === null ? null : filteredOptions[index].value,
        },
      };
      onChange?.(event);

      if (!isControlled) {
        setUncontrolledSelectedIndex(index);
      }
    },
    [isControlled, onChange, filteredOptions, name],
  );

  const selectContext = useMemo(
    () => ({
      activeIndex,
      selectedIndex,
      getItemProps,
      handleSelect,
    }),
    [activeIndex, selectedIndex, getItemProps, handleSelect],
  );

  const showCancelButton = !required && selectedIndex !== null;

  return (
    <div>
      <input
        className="hidden-focusable"
        tabIndex={-1}
        id={id}
        name={name}
        value={selectedIndex !== null ? filteredOptions[selectedIndex].value : ""}
        onFocus={() => void divSelectionRef.current.focus()}
        readOnly
      />
      <div
        data-color={color}
        aria-disabled={disabled}
        className={clsx(
          "p8n-input-text box-border flex cursor-pointer rounded-[calc(var(--h-input)/2)] -outline-offset-1",
          selectionClassName,
          sizeVariant[size],
          isOpen && "focus",
        )}
        data-variant={variant}
        ref={mergedRef}
        tabIndex={0}
        style={{
          width: typeof width === "number" ? `${width}px` : width,
        }}
        {...getReferenceProps({ onFocus, onBlur })}
      >
        <span className="flex flex-1 items-center truncate px-2">
          {selectedIndex !== null ? (
            <SelectSelectionComponent {...filteredOptions[selectedIndex]} key={selectedIndex} />
          ) : (
            placeholder
          )}
        </span>
        {showCancelButton && (
          <Button
            withRipple={false}
            type="button"
            aria-label={translate?.("button.erase")}
            icon
            variant="text"
            color="gray"
            onMouseDown={(e) => {
              // we don't want dropdown to open
              e.stopPropagation();
            }}
            onClick={() => {
              handleSelect(null);
            }}
          >
            <i className="fe-cancel" aria-hidden="true"></i>
          </Button>
        )}
        {!showCancelButton && showArrow && (
          <Button
            color="gray"
            withRipple={false}
            icon
            variant="text"
            focusable={false}
            type="button"
            aria-label={translate?.(isOpen ? "button.close" : "button.open")}
            size="input"
          >
            <i className={isOpen ? "fe-angle-up" : "fe-angle-down"} aria-hidden="true"></i>
          </Button>
        )}
      </div>
      <FloatingPortal>
        <SelectContext.Provider value={selectContext}>
          {isOpen && (
            <FloatingFocusManager context={context} modal={false}>
              <div
                className="z-dialog outline-hidden"
                data-testid="select-list"
                ref={refs.setFloating}
                style={{
                  ...floatingStyles,
                  zIndex,
                }}
                {...getFloatingProps()}
              >
                <Dialog
                  role="presentation"
                  placement={context.placement}
                  className={clsx(
                    "motion-safe:animate-fade-in-list max-h-80 overflow-auto",
                    dialogClassName,
                  )}
                  rounded={!dialogClassName}
                >
                  {searchable && (
                    <div className="p-2">
                      <Input
                        color="gray"
                        placeholder="Search"
                        tabIndex={selectedIndex === null ? 0 : -1}
                        value={search}
                        onChange={handleSearchChange}
                        onFocus={() => setSearchHasFocus(true)}
                        onBlur={() => setSearchHasFocus(false)}
                      ></Input>
                    </div>
                  )}
                  {SelectOptionCustomComponent ? (
                    <FloatingList elementsRef={listRef} labelsRef={labelsRef}>
                      {filteredOptions.map((option) => (
                        <SelectOptionCustomComponent {...option} key={option.value} />
                      ))}
                    </FloatingList>
                  ) : (
                    filteredOptions.map((option, index) => {
                      const isActive = activeIndex === index;
                      const isSelected = selectedIndex === index;

                      return (
                        <button
                          key={option.value}
                          className={clsx(
                            "option",
                            isSelected ? "bg-gray-2" : isActive && "bg-gray-1",
                          )}
                          data-presentation="compact"
                          role="option"
                          aria-selected={isSelected}
                          tabIndex={isActive ? 0 : -1}
                          ref={(node) => {
                            listRef.current[index] = node;
                          }}
                          {...getItemProps({
                            onClick: () => handleSelect(index),
                          })}
                        >
                          {option.label}
                        </button>
                      );
                    })
                  )}
                </Dialog>
              </div>
            </FloatingFocusManager>
          )}
        </SelectContext.Provider>
      </FloatingPortal>
    </div>
  );
}
