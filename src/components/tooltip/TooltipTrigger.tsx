import type { HTMLProps, RefObject } from "react";
import { cloneElement, isValidElement } from "react";
import { useTooltipContext } from "./useTooltipContext";
import { useMergeRefs } from "@floating-ui/react";

interface Props extends HTMLProps<HTMLElement> {
  /* allows the user to pass any element as the anchor instead of <button> */
  asChild?: boolean;
  ref?: RefObject<HTMLElement>;
}

export function TooltipTrigger({ children, asChild = false, ref, ...props }: Props) {
  const context = useTooltipContext();
  const childrenRef = asChild && isValidElement(children) ? (children.props as any).ref : undefined;
  const mergedRef = useMergeRefs([context.refs.setReference, ref, childrenRef]);

  if (asChild && isValidElement(children)) {
    return cloneElement(
      children,
      // oxlint-disable-next-line react/refs -- la ref est transmise, pas lue pendant le rendu
      context.getReferenceProps({
        ...props,
        ...(children.props ?? {}),
        ref: mergedRef,
        // @ts-ignore
        "data-state": context.open ? "open" : "closed",
      }),
    );
  }

  return (
    <abbr ref={mergedRef} {...context.getReferenceProps(props)}>
      {children}
    </abbr>
  );
}
