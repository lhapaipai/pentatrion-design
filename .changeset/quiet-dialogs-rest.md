---
"pentatrion-design": patch
---

fix nested dialog role in Tooltip, Popover, ContextMenu, DropdownMenu

Button: `selected` is now exposed as `aria-pressed` (omitted when undefined) instead of `aria-checked`, explicit `role="button"` removed. The `current` variant also matches `aria-pressed="true"`: a Button that already sets `aria-pressed` now gets the selected background.

HrefButton: explicit `role="button"` removed, it is now exposed as a link. `selected` is exposed as `aria-current="page"` instead of `aria-checked`, and no longer adds the unused `active` class. When `disabled`, the `href` is dropped so the link can no longer be focused or followed with the keyboard.

The `dark:` variant now follows the `.dark` class, like the color tokens, instead of the system `prefers-color-scheme`. This applies to every project importing `pentatrion-design/tailwind`, including its own `dark:` utilities.

Field: error and warning messages keep a readable contrast inside a `.dark` container.

ModalTrigger, PopoverTrigger, TooltipTrigger: with `asChild`, the trigger element is now always registered as the floating reference, even when the child has its own `ref`. Closing a modal opened from an `asChild` trigger returns the focus to that trigger. Without `asChild`, a `ref` set on a child is no longer attached to the trigger button.

DropdownMenuNested: the root trigger is registered again as the floating reference, which fixes the menu position and closing it with a second click.
