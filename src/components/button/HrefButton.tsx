import type { ComponentProps, RefObject } from "react";
import { useImperativeHandle, useRef } from "react";
import clsx from "clsx";
import { useRipple } from "../../hooks/useRipple";
import type { ButtonProps } from "./Button";
import { buttonVariants } from "./Button";

export type HrefButtonProps = ComponentProps<"a"> &
  Pick<
    ButtonProps,
    "withRipple" | "variant" | "size" | "color" | "selected" | "icon" | "disabled" | "width"
  > & { ref?: RefObject<HTMLAnchorElement> };

export function HrefButton({
  withRipple = true,
  variant = "contained",
  color = "yellow",
  size = "medium",
  width = "fit",
  className,
  disabled,
  children,
  selected = false,
  icon = false,
  href,
  ref,
  ...props
}: HrefButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null!);

  useImperativeHandle<HTMLAnchorElement | null, HTMLAnchorElement | null>(
    ref,
    () => anchorRef.current,
  );

  const ripples = useRipple(anchorRef);

  return (
    <a
      role={disabled ? "link" : undefined}
      href={disabled ? undefined : href}
      ref={anchorRef}
      className={clsx(
        buttonVariants({ variant, size, width, icon: size === "custom" ? "custom" : icon }),
        className,
      )}
      data-color={color}
      data-variant={variant}
      aria-current={selected ? "page" : undefined}
      aria-disabled={disabled || undefined}
      {...props}
    >
      {!disabled && withRipple && ripples}
      {children}
    </a>
  );
}
