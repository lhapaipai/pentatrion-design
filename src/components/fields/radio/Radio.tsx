import type { ComponentPropsWithRef, ReactNode, RefObject } from "react";
import { type ThemeColor } from "../../../types";
import clsx from "clsx";
import type { ButtonProps } from "../../button";
import { buttonVariants } from "../../button";

export interface RadioProps extends ComponentPropsWithRef<"input"> {
  color?: ThemeColor;
  variant?: "contained" | "light" | "outlined" | "text" | "ghost";
  width?: "fit" | "full" | "custom";
  description?: ReactNode;
  ref?: RefObject<HTMLInputElement>;
}

export function Radio({
  disabled = false,
  color = "yellow",
  children,
  description,
  className,
  ref,
  ...rest
}: RadioProps) {
  return (
    <label
      aria-disabled={disabled}
      className={clsx("flex cursor-pointer", description ? "items-start" : "items-center")}
    >
      <input
        data-color={color}
        ref={ref}
        type="radio"
        className={clsx(
          "p8n-input-radio",
          "my-1 mr-2 inline-block h-6 w-6 shrink-0 cursor-pointer appearance-none rounded-full bg-origin-border p-0 -outline-offset-1 select-none",
          className,
        )}
        {...(disabled ? { disabled } : {})}
        {...rest}
      />
      {description ? (
        <span className="flex flex-col">
          {/* leading-8 = h-6 + my-1 du rond : le libellé reste aligné sur lui */}
          <span className="leading-8">{children}</span>
          <span className="text-body-sm text-gray-6">{description}</span>
        </span>
      ) : (
        children
      )}
    </label>
  );
}

export interface RadioWithLegendProps extends RadioProps {
  label: string;
  labelClassName?: string;
}

export function RadioWithLegend({
  disabled = false,
  color = "yellow",
  children,
  label,
  labelClassName,
  className,
  ref,
  ...rest
}: RadioWithLegendProps) {
  /**
   * Add [data-radio="legend"] into parent of children
   */
  return (
    <label aria-disabled={disabled} className={clsx("flex cursor-pointer flex-col")}>
      {children}
      <span className="flex items-center">
        <input
          data-color={color}
          ref={ref}
          type="radio"
          className={clsx(
            "p8n-input-radio",
            "my-1 mr-2 inline-block h-6 w-6 shrink-0 cursor-pointer appearance-none rounded-full bg-origin-border p-0 -outline-offset-1 select-none",
            className,
          )}
          {...(disabled ? { disabled } : {})}
          {...rest}
        />
        <span className={labelClassName}>{label}</span>
      </span>
    </label>
  );
}

export interface RadioButtonProps extends Omit<RadioProps, "size" | "color"> {
  color?: ButtonProps["color"];
  size?: "small" | "medium" | "large" | "custom" | "input";
  icon?: boolean;
}
export function RadioButton({
  disabled = false,
  color = "yellow",
  children,
  className,
  variant = "light",
  width = "fit",
  size = "medium",
  icon = false,

  ref,
  ...rest
}: RadioButtonProps) {
  return (
    <label
      aria-disabled={disabled}
      className={clsx(className, buttonVariants({ variant, width, size, icon }))}
      data-color={color}
    >
      <input
        ref={ref}
        type="radio"
        className="h-0 w-0 translate-x-[-9999px] overflow-hidden"
        {...(disabled ? { disabled } : {})}
        {...rest}
      />
      {children}
    </label>
  );
}
