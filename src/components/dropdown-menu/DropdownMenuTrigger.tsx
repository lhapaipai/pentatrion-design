import { useDropdownMenuContext } from "./useDropdownMenuContext";
import { useMergeRefs } from "@floating-ui/react";
import type { ButtonProps } from "../button";
import { Button } from "../button";

export function DropdownMenuTrigger({
  variant = "text",
  color = "gray",
  children,
  asChild = false,
  ref,
  ...props
}: ButtonProps) {
  const context = useDropdownMenuContext();
  const childrenRef = (children as any).ref;

  const mergedRef = useMergeRefs([context.refs.setReference, ref, childrenRef]);

  return (
    <Button
      asChild={asChild}
      variant={variant}
      color={color}
      ref={mergedRef as any}
      data-state={context.open ? "open" : "closed"}
      {...context.getReferenceProps()}
      {...props}
    >
      {children}
    </Button>
  );
}
