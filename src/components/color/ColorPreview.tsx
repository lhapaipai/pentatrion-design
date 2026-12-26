import type { ComponentProps, RefObject } from "react";
import { useImperativeHandle, useRef } from "react";
import clsx from "clsx";
import { useRipple } from "pentatrion-design/hooks";
import type { Color, BrandPalette } from "./config";
import { defaultBrandPalette, getColorValue } from "../../lib/palette";
import type { ThemeColor } from "../../types";
import { useTranslate } from "../i18n";

export interface ColorPreviewProps extends Omit<ComponentProps<"button">, "color" | "value"> {
  withRipple?: boolean;

  value?: Color | null | string;
  color?: ThemeColor;
  label?: string;
  palette?: BrandPalette;
  showValue?: boolean;
  className?: string;
  ref?: RefObject<HTMLButtonElement>;
}

export function ColorPreview({
  value: unknownColor,
  withRipple = true,
  color = "yellow",
  label,
  showValue = false,
  palette = defaultBrandPalette,
  className,
  ref,
  ...rest
}: ColorPreviewProps) {
  const t = useTranslate();
  const value: Color | null =
    typeof unknownColor === "string" ? { type: "raw", hex: unknownColor } : (unknownColor ?? null);

  const valueLabel =
    label ??
    (value
      ? showValue
        ? value.type === "raw"
          ? value.hex
          : value.name
        : null
      : (t?.("form.values.color.inherit") ?? "Par défault"));

  const buttonRef = useRef<HTMLButtonElement>(null!);

  useImperativeHandle<HTMLButtonElement | null, HTMLButtonElement | null>(
    ref,
    () => buttonRef.current,
  );

  const ripples = useRipple(buttonRef);

  return (
    <button
      ref={buttonRef}
      data-color={color}
      className="p8n-input-text group relative flex h-8 cursor-pointer overflow-clip rounded-2xl p-1 -outline-offset-1 active:translate-y-px"
      {...rest}
    >
      {withRipple && ripples}
      <span
        className={clsx(
          "absolute inset-1 flex items-center justify-center rounded-2xl transition-transform group-hover:scale-150",
          valueLabel === null && "min-w-12",
          className,
        )}
        style={{ backgroundColor: value ? getColorValue(value, palette) : undefined }}
      ></span>
      <span
        className={clsx(
          "relative flex h-full items-center justify-center px-2 rounded-2xl",
          valueLabel === null && "min-w-12",
          className,
          !value && "border border-dashed border-gray-3",
        )}
      >
        {valueLabel}
      </span>
    </button>
  );
}
