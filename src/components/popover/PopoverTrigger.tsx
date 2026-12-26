import type { HTMLProps, RefObject } from "react";
import { cloneElement, isValidElement } from "react";
import { usePopoverContext } from ".";
import { useMergeRefs } from "@floating-ui/react";
import { Button } from "../button";

interface Props extends HTMLProps<HTMLElement> {
  asChild?: boolean;
  ref?: RefObject<HTMLElement>;
}

export function PopoverTrigger({ children, asChild = false, ref, ...props }: Props) {
  const context = usePopoverContext();
  const childrenRef = asChild && isValidElement(children) ? (children.props as any).ref : undefined;

  const mergedRefs = useMergeRefs([context.refs.setReference, ref, childrenRef]);

  if (asChild && isValidElement(children)) {
    return cloneElement(
      children,
      // oxlint-disable-next-line react/refs -- la ref est transmise, pas lue pendant le rendu
      context.getReferenceProps({
        ...props,
        ...(children.props ?? {}),
        ref: mergedRefs,
        // @ts-ignore
        "data-state": context.open ? "open" : "closed",
      }),
    );
  }

  return (
    <Button
      variant="outlined"
      ref={mergedRefs as any}
      data-state={context.open ? "open" : "closed"}
      {...context.getReferenceProps(props)}
    >
      {children}
    </Button>
  );
}
