import clsx from "clsx";
import { useEffect } from "react";

import { Button } from "../button";
import { Dialog } from "../dialog";
import { useTranslate } from "../i18n";
import { Loader } from "../loader";
import type { Message } from "../../types";

export type SnackProps = Partial<Message> & {
  onRemove?: () => void;
};

export function Snack({
  expiration = 5000,
  content = "",
  color = "yellow",
  withLoader = false,
  canClose = false,
  onRemove = () => {},
}: SnackProps) {
  const translate = useTranslate();

  useEffect(() => {
    if (expiration === -1) {
      return;
    }

    const timeoutId = setTimeout(() => onRemove(), expiration);
    return () => void clearTimeout(timeoutId);
  }, [onRemove, expiration]);

  return (
    <Dialog
      className={clsx("motion-safe:animate-fade-in pointer-events-auto", "ll-snack")}
      placement="top"
      color={color}
      role={color !== "red" ? "status" : "alertdialog"}
    >
      <div className="flex w-fit min-w-60 items-center px-2 py-1">
        <span className="flex-1 pr-4">{content}</span>
        {withLoader && <Loader size="small" color="gray" />}

        {canClose && (
          <Button
            icon
            aria-label={translate?.("button.close")}
            variant="text"
            color="gray"
            onClick={onRemove}
          >
            <i className="fe-cancel" aria-hidden="true"></i>
          </Button>
        )}
      </div>
    </Dialog>
  );
}
