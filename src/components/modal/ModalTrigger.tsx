import { cloneElement, isValidElement } from "react";
import { useMergeRefs } from "@floating-ui/react";
import type { ButtonProps } from "../button/Button";
import { Button } from "../button/Button";
import { useModalContext } from "./useModalContext";

interface Props extends ButtonProps {
  asChild?: boolean;
}

export function ModalTrigger({ children, asChild = false, size, ref, ...props }: Props) {
  const context = useModalContext();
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
      type="button"
      ref={mergedRefs as any}
      size={size}
      data-state={context.open ? "open" : "closed"}
      {...context.getReferenceProps(props)}
    >
      {children}
    </Button>
  );
}
