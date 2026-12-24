---
"pentatrion-design": patch
---

Icon buttons now have an accessible name, read from the `TranslationProvider`. Without a provider they remain unnamed. Keys to provide:

- `button.close`: ModalHeader, PopoverHeader, Snack, ColorPicker, ChromaticityPicker, SelectLegacy
- `button.open`: SelectLegacy
- `button.showPassword`, `button.hidePassword`: PasswordField
- `button.erase`: Autocomplete, SelectLegacy, Stars, MappedStars
- `button.delete`: Badge, FileField, wysiwyg link editor
- `button.validate`, `button.cancel`, `button.edit`: wysiwyg link editor
- `button.resize`: ResizeArea
- `wysiwyg.button.blockFormat`, `wysiwyg.button.elementFormat` (with a `format` parameter): wysiwyg toolbar

Decorative icons are now hidden from assistive technologies (`aria-hidden`).
