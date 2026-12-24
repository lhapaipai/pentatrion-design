---
"pentatrion-design": patch
---

fix nested dialog role in Tooltip, Popover, ContextMenu, DropdownMenu

Button: `selected` is now exposed as `aria-pressed` (omitted when undefined) instead of `aria-checked`, explicit `role="button"` removed. The `current` variant also matches `aria-pressed="true"`: a Button that already sets `aria-pressed` now gets the selected background.
