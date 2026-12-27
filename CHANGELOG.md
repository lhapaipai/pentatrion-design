## 1.4.5

### Patch Changes

- 1e1c864: fix flex height in marker container

## 1.4.4

### Patch Changes

- typescript typing

## 1.4.3

### Patch Changes

- bd3de3a: Select, InputButton: inside a `Field`, the focusable element is now named by the field label (InputButton announces the label followed by its value). Select accepts `aria-label` and `aria-labelledby` for use outside a `Field`.
- bd3de3a: Icon buttons now have an accessible name, read from the `TranslationProvider`. Without a provider they remain unnamed. Keys to provide:

  - `button.close`: ModalHeader, PopoverHeader, Snack, ColorPicker, ChromaticityPicker, SelectLegacy
  - `button.open`: SelectLegacy
  - `button.showPassword`, `button.hidePassword`: PasswordField
  - `button.erase`: Autocomplete, SelectLegacy, Stars, MappedStars
  - `button.delete`: Badge, FileField, wysiwyg link editor
  - `button.validate`, `button.cancel`, `button.edit`: wysiwyg link editor
  - `button.resize`: ResizeArea
  - `wysiwyg.button.blockFormat`, `wysiwyg.button.elementFormat` (with a `format` parameter): wysiwyg toolbar

  Decorative icons are now hidden from assistive technologies (`aria-hidden`).

## 1.4.2

### Patch Changes

- 7f188ed: fix nested dialog role in Tooltip, Popover, ContextMenu, DropdownMenu

  Button: `selected` is now exposed as `aria-pressed` (omitted when undefined) instead of `aria-checked`, explicit `role="button"` removed. The `current` variant also matches `aria-pressed="true"`: a Button that already sets `aria-pressed` now gets the selected background.

  HrefButton: explicit `role="button"` removed, it is now exposed as a link. `selected` is exposed as `aria-current="page"` instead of `aria-checked`, and no longer adds the unused `active` class. When `disabled`, the `href` is dropped so the link can no longer be focused or followed with the keyboard.

  The `dark:` variant now follows the `.dark` class, like the color tokens, instead of the system `prefers-color-scheme`. This applies to every project importing `pentatrion-design/tailwind`, including its own `dark:` utilities.

  Field: error and warning messages keep a readable contrast inside a `.dark` container.

  ModalTrigger, PopoverTrigger, TooltipTrigger: with `asChild`, the trigger element is now always registered as the floating reference, even when the child has its own `ref`. Closing a modal opened from an `asChild` trigger returns the focus to that trigger. Without `asChild`, a `ref` set on a child is no longer attached to the trigger button.

  DropdownMenuNested: the root trigger is registered again as the floating reference, which fixes the menu position and closing it with a second click.

## 1.4.1

### Patch Changes

- f27f4e7: enhance color zod schemas

## 1.4.0

### Minor Changes

- 8beca5a: DateField: value is now a wall-clock string (no time zone) instead of a Date, add dateTimeLocalSchema and formatDateTimeLocal

## 1.3.16

### Patch Changes

- 4de0148: added textChromacity

## 1.3.15

### Patch Changes

- 3da0ad7: radios, radiosField : add description prop

## 1.3.14

### Patch Changes

- c6cd162: autocomplete prevent default

## 1.3.13

### Patch Changes

- 8ac1b5b: fix slot component ref transmission (best fix for Range, AudioRange)

## 1.3.12

### Patch Changes

- f75b55f: useTooltip pointer interaction fix
- 505b1fc: fix Range field useRef
- 84ffd3b: fix Autocomplete Select a11y
- 395c9c1: fix invalide DateField
- 6953db4: fix slug fiekd cursor position

## 1.3.11

### Patch Changes

- b4d62f3: update deps

## 1.3.10

### Patch Changes

- e0cb382: enhance AudioRange, Range a11y

## 1.3.9

### Patch Changes

- b91e176: button loader width
- b91e176: toasts manager expiration

## 1.3.8

### Patch Changes

- 230c83c: fix disabled button when loading

## 1.3.7

### Patch Changes

- c242b04: isolate color config into lib

## 1.3.6

### Patch Changes

- d04c163: slugfield add placeholder

## 1.3.5

### Patch Changes

- ed057f1: color better management of dark mode computation

## 1.3.4

### Patch Changes

- ecb88e3: fix wysiwygField child errors reports

## 1.3.3

### Patch Changes

- 1503a74: ColorPreview add null value

## 1.3.2

### Patch Changes

- 972e2ff: upgrade deps

## 1.3.1

### Patch Changes

- 8bad967: fix range ref
- 8bad967: fix color refactor inside storybook

## 1.3.0

### Minor Changes

- add color advanced picker and custom fields

### Patch Changes

- 4657ad8: externalise Color

## 1.2.14

### Patch Changes

- 701f1c0: add ColorSwatchGrid
- 701f1c0: responsive wysiwyg

## 1.2.13

### Patch Changes

- cd5ab7d: enhance modal

## 1.2.12

### Patch Changes

- 4cce0c9: update deps
- 4cce0c9: enhance Range AudioRange RangeField

## 1.2.11

### Patch Changes

- 53018ea: tabs added preload prop

## 1.2.10

### Patch Changes

- 4b3bd91: enhance button loader

## 1.2.9

### Patch Changes

- dabacb0: add shape for checkbox

## 1.2.8

### Patch Changes

- a42eb6b: enhance checkboxesField radiosField direction prop

## 1.2.7

### Patch Changes

- b21f8c8: better wysiwygSchema validation
- 6dc10d7: enhance wysiwyg submitOnEnterPlugin
- 6dc10d7: fix useDoubleCheck typing
- 6dc10d7: fix fileField

## 1.2.6

### Patch Changes

- a397eac: Fix ColorField translation
- a397eac: Merge useTranslate and useWysiwygTranslate into a single hook
- a397eac: Migrate Tailwind CSS class rules across components
- a397eac: Fix ModalContent form conflict caused by createPortal
- a397eac: Fix ResizableHandle event stopPropagation
- a397eac: Simplify MediaPreview implementation
- a397eac: Add prefix/suffix support to Textarea
- a397eac: Upgrade shadow styles used by Button and related components

## 1.2.5

### Patch Changes

- 1f68b5f: more generic fieldname typing

## 1.2.4

### Patch Changes

- fix a11y InputButton

## 1.2.3

### Patch Changes

- fix a11y for fields with label htmlFor

## 1.2.2

### Patch Changes

- 7f9d59b: update dependencies, fix oxlint errors

## 1.2.1

### Patch Changes

- 82aed74: reconfigure github workflow

## 1.1.2

### Patch Changes

- 650d02f: update dependencies
- migrate oxlint / oxfmt

## 1.1.1

### Patch Changes

- 9cc5fbe: fix hydration mismatch with boolean attributes

## 0.1.3

### Patch Changes

- 275ae50: autocomplete add autofocus option

## 0.1.2

### Patch Changes

- bde366d: fix file extension for imports and add tsc-alias

## 0.0.14

### Patch Changes

- e9075d5: fix export .d.ts files

## 0.0.13

### Patch Changes

- fef7f38: Pentatrion-design has its own repository !!

## 0.0.12

### Patch Changes

- fix notificationsConsumer pointer event none

## 0.0.11

### Patch Changes

- add input/button color
- fix notificationsProvider pointer event none

## 0.0.10

### Patch Changes

- add textarea
- modal without size className for more flexibility
- tabs without border-radius for more flexibility

## 0.0.9

### Patch Changes

- modal add ComponentProps to parent
- modal fix forwardRef to functional component

## 0.0.8

### Patch Changes

- Range fix ComponentPropsWithRef import
- tsconfig remove extends from base

## 0.0.3

### Patch Changes

- Range add component
- LinkButton add component
- fix Toggle cursor pointer
- ResizeArea add more Props
