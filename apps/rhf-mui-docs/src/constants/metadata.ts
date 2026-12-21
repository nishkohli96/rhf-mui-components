import type { Metadata } from 'next';

/** Canonical origin of the deployed docs — no trailing slash. */
export const websiteUrl = 'https://rhf-mui-components.nishkohli.in';

export const appName = 'RHF-MUI Components';
export const defaultPageDescription
  = '25+ form-library-independent Material UI components for forms or standalone use — docs, live demos and full props reference.';

export const pageMetadata: Record<string, Metadata> = {
  home: {
    title: { absolute: 'RHF-MUI Components — Material UI fields for React Hook Form' },
    description:
      'Production-ready, form-library-independent Material UI form components for React Hook Form and beyond, with consistent labels, helper text and validation UI.'
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you\'re looking for doesn\'t exist or may have moved.'
  },
  introduction: {
    title: 'Introduction',
    description:
      '25+ form-library-agnostic Material UI form components — installation, quick start, live demos and full component API reference.'
  },
  gettingStarted: {
    title: 'Getting Started',
    description:
      'Install @nish1896/mui-components, explore the package structure and build your first controlled Material UI form field.'
  },
  customization: {
    title: 'Customization',
    description:
      'Configure ConfigProvider once to apply global default styles for FormLabel, FormControlLabel and FormHelperText, set a shared dateAdapter, and enable allLabelsAboveFields — no per-component overrides needed.'
  },
  /* ----- Form Examples ----- */
  inputsExample: {
    title: 'Inputs',
    description:
      'A React Hook Form example using RHFTextField, RHFTextArea, RHFPasswordInput, RHFNumberInput, RHFNumberStepper, RHFUnitInput, RHFTagsInput and RHFFileUploader. Validation using registerOptions.'
  },
  selectExample: {
    title: 'Select with Class-Validator',
    description:
      'A React Hook Form example using RHFSelect and RHFNativeSelect, with validation managed using class-validator.'
  },
  autocompleteExample: {
    title: 'Autocomplete',
    description:
      'A React Hook Form example using RHFAutocomplete, RHFAutocompleteObject, RHFMultiAutocomplete, RHFMultiAutocompleteObject and RHFCountrySelect, backed by a live API-driven option list.'
  },
  checkboxAndRadioExample: {
    title: 'Checkbox & Radio Group',
    description:
      'A React Hook Form example using RHFCheckbox, RHFCheckboxGroup and RHFRadioGroup, with field-level validation rules.'
  },
  switchSliderRatingExample: {
    title: 'Switch, Slider & Rating',
    description:
      'A React Hook Form example using RHFSwitch, RHFSlider and RHFRating to bind toggle, range and rating inputs to form state.'
  },
  dateTimePickersExample: {
    title: 'Date & Time Pickers',
    description:
      'A React Hook Form example using RHFDatePicker, RHFMobileDatePicker, RHFTimePicker and RHFDateTimePicker, validated with a Yup schema.'
  },
  miscComponentsExample: {
    title: 'Miscellaneous Components',
    description:
      'A React Hook Form example using external components like RHFColorPicker, RHFPhoneInput, RHFRichTextEditor and RHFTipTapRte.'
  },
  customizationExample: {
    title: 'Styled form with reusable components',
    description:
      'A form built from reusable Styled* wrappers — TextField, Select, Autocomplete, a customized DatePicker and an iOS-style Switch — wired to React Hook Form with registerOptions validation, and a ConfigProvider supplying shared label/helper styles and the date adapter.'
  },
  completeFormExample: {
    title: 'Complete Form — React Hook Form',
    description:
      'Every component in this package wired into a single React Hook Form, validated with plain registerOptions rules and a live values-and-errors readout.'
  },
  completeFormJoiExample: {
    title: 'Complete Form — React Hook Form + Joi',
    description:
      'Every component in this package wired into a single React Hook Form, validated by a Joi schema via @hookform/resolvers, with a live values-and-errors readout.'
  },
  /* ----- Migration Guide ----- */
  migrationGuide_v1v2: {
    title: 'Migration Guide — v1 to v2',
    description:
      'Step-by-step guide for upgrading @nish1896/rhf-mui-components from v1 to v2 — the control prop migration, enhanced validation, disabled-field support and per-component breaking changes.'
  },
  migrationGuide_v2v3: {
    title: 'Migration Guide — v2 to v3',
    description:
      'Migration guide for upgrading @nish1896/rhf-mui-components from v2 to v3, with Material UI v7 and MUI X Date Pickers v8 compatibility.'
  },
  migrationGuide_v3v4: {
    title: 'Migration Guide — v3 to v4',
    description:
      'Step-by-step guide for upgrading @nish1896/rhf-mui-components from v3 to v4 — the onValueChange signature change, RHF disabled-state support, and breaking changes to RHFFileUploader, RHFCountrySelect, RHFColorPicker and RHFPhoneInput.'
  },
  migrationGuide_v4v5: {
    title: 'Migration Guide — v4 to v5',
    description:
      'Step-by-step guide for upgrading @nish1896/rhf-mui-components from v4 to v5 for Material UI v9 and MUI X Date Pickers v9 compatibility, covering the slotProps rename and other pass-through prop changes.'
  }
};

/**
 * SEO metadata for every component documentation page, keyed by component
 * name (the picker families use their base component as the page key).
 * Kept separate from the demo-page `pageMetadata` above and version-agnostic,
 * so the same record can back the v2 docs — each `page.mdx` just does
 * `export const metadata = componentMetadata.MUIXxx;`.
 */
export const componentMetadata: Record<string, Metadata> = {
  RHFTextField: {
    title: { absolute: 'RHFTextField — Material UI TextField for React Hook Form' },
    description:
      'MUITextField — a controlled Material UI text field with built-in label, error and helper-text handling. Usage, live examples and full props reference.'
  },
  RHFTextArea: {
    title: { absolute: 'RHFTextArea — Multiline Text Area with Character Limit' },
    description:
      'RHFTextArea — a React Hook Form multiline text field with auto-grow, a maximum character limit and an optional character counter. Usage, validation and full props reference.'
  },
  RHFPasswordInput: {
    title: { absolute: 'RHFPasswordInput — Password Field with Show/Hide Toggle' },
    description:
      'Controlled Material UI password field with a show/hide toggle, label, error and helper-text handling.'
  },
  RHFNumberInput: {
    title: { absolute: 'RHFNumberInput — Number Input for React Hook Form' },
    description:
      'Controlled numeric Material UI input with decimal, integer, non-negative and step constraints.'
  },
  RHFNumberStepper: {
    title: { absolute: 'RHFNumberStepper — Number Input with +/- Buttons' },
    description:
      'RHFNumberStepper — a React Hook Form number input with always-visible increment and decrement buttons, min/max bounds, integer and decimal rules, and an optional caption.'
  },
  RHFTagsInput: {
    title: { absolute: 'RHFTagsInput — Chip-Based Tags Input' },
    description:
      'Controlled Material UI tags input — type or paste to add chips, with add/delete/paste interception.'
  },
  RHFFileUploader: {
    title: { absolute: 'RHFFileUploader — File Upload with Drag & Drop' },
    description:
      'Controlled Material UI file uploader with drag-and-drop, type/size/count validation and custom renderers.'
  },
  RHFSelect: {
    title: { absolute: 'RHFSelect — Material UI Select for React Hook Form' },
    description:
      'Controlled Material UI Select supporting single/multiple selection and primitive or object options.'
  },
  RHFNativeSelect: {
    title: { absolute: 'RHFNativeSelect — Native Select for React Hook Form' },
    description:
      'Controlled Material UI native <select> for lightweight dropdowns, especially on mobile.'
  },
  RHFUnitInput: {
    title: { absolute: 'RHFUnitInput — Number Input with Unit Dropdown' },
    description:
      'RHFUnitInput — a React Hook Form number input paired with a unit dropdown, storing a { unit, value } object. Usage, validation and full props reference.'
  },
  RHFAutocomplete: {
    title: { absolute: 'RHFAutocomplete — Searchable Select with Free Text' },
    description:
      'Controlled Material UI Autocomplete storing primitive values, with single/multiple and freeSolo support.'
  },
  RHFAutocompleteObject: {
    title: { absolute: 'RHFAutocompleteObject — Autocomplete Storing Full Objects' },
    description:
      'Controlled Material UI Autocomplete for React Hook Form that stores the full selected option object(s) as its value, with label, error and helper-text handling.'
  },
  RHFCountrySelect: {
    title: { absolute: 'RHFCountrySelect — Country Select with Flags' },
    description:
      'Controlled country picker built on Material UI Autocomplete with flags and preferred countries.'
  },
  RHFMultiAutocomplete: {
    title: { absolute: 'RHFMultiAutocomplete — Multi-Select with Select All' },
    description:
      'Controlled multi-select Material UI Autocomplete for React Hook Form, with option checkboxes, a Select-All toggle, and freeSolo support.'
  },
  RHFMultiAutocompleteObject: {
    title: { absolute: 'RHFMultiAutocompleteObject — Multi-Select Storing Objects' },
    description:
      'Controlled multi-select Material UI Autocomplete storing an array of complete option objects.'
  },
  RHFCheckbox: {
    title: { absolute: 'RHFCheckbox — Material UI Checkbox for React Hook Form' },
    description:
      'Controlled single Material UI Checkbox for React Hook Form, with label, helper text and error display wired in. Usage, live demo and full props reference.'
  },
  RHFCheckboxGroup: {
    title: { absolute: 'RHFCheckboxGroup — Checkbox Group for React Hook Form' },
    description:
      'Controlled group of Material UI checkboxes for React Hook Form, storing an array of selected values from primitive or object options.'
  },
  RHFRadioGroup: {
    title: { absolute: 'RHFRadioGroup — Radio Group for React Hook Form' },
    description:
      'Controlled Material UI RadioGroup for React Hook Form — single choice from primitive or object options, with label, error and helper-text handling and a live demo.'
  },
  RHFSwitch: {
    title: { absolute: 'RHFSwitch — Material UI Switch for React Hook Form' },
    description:
      'Controlled Material UI Switch (on/off toggle) for React Hook Form, with label, helper text and error display handled for you. Usage, live demo and props reference.'
  },
  RHFSlider: {
    title: { absolute: 'RHFSlider — Single & Range Slider' },
    description: 'Controlled Material UI Slider for React Hook Form — single value or a min/max range, custom marks and step, with built-in label, error and helper-text handling.'
  },
  RHFRating: {
    title: { absolute: 'RHFRating — Star Rating for React Hook Form' },
    description:
      'Controlled Material UI Rating (star) input for React Hook Form, with configurable max, precision and read-only mode, plus label, error and helper-text handling.'
  },
  RHFDatePicker: {
    title: { absolute: 'RHFDatePicker — Date Picker for React Hook Form' },
    description:
      'Controlled Material UI X date pickers — responsive, desktop, mobile and static variants with label, error and helper-text handling.'
  },
  RHFTimePicker: {
    title: { absolute: 'RHFTimePicker — Time Picker for React Hook Form' },
    description:
      'Controlled Material UI X time pickers — responsive, desktop, mobile and static variants with label, error and helper-text handling.'
  },
  RHFDateTimePicker: {
    title: { absolute: 'RHFDateTimePicker — Date-Time Picker for React Hook Form' },
    description:
      'Controlled Material UI X date-time pickers — responsive, desktop, mobile and static variants with label, error and helper-text handling.'
  },
  RHFColorPicker: {
    title: { absolute: 'RHFColorPicker — Color Picker for React Hook Form' },
    description:
      'Controlled color picker built on react-color-palette with label, error and helper-text handling.'
  },
  RHFPhoneInput: {
    title: { absolute: 'RHFPhoneInput — International Phone Input' },
    description:
      'Controlled international phone input with country dropdown, search and structured value output.'
  },
  RHFRichTextEditor: {
    title: { absolute: 'RHFRichTextEditor — CKEditor Rich Text Editor' },
    description:
      'Controlled CKEditor 5 rich text editor for React Hook Form — stores HTML in form state, with label, error and helper-text handling, and a live demo.'
  },
  RHFTipTapRte: {
    title: { absolute: 'RHFTipTapRte — Tiptap Rich Text Editor' },
    description:
      'RHFTipTapRte — a lightweight, MIT-licensed Tiptap rich text editor for React Hook Form that stores HTML. Usage, custom toolbar and extensions, and full props reference.'
  },
  /* ----- Form Helpers ----- */
  fieldNameToId: {
    title: 'fieldNameToId',
    description: 'Converts a nested or array-indexed form field name (e.g. `phones[0].number`) into a sanitized, stable HTML id — safe for pairing form controls with `<label htmlFor>`.'
  },
  fieldNameToLabel: {
    title: 'fieldNameToLabel',
    description: 'Generates a human-readable field label from a camelCase or snake_case fieldName, so you don\'t have to hand-write a label for every field.'
  },
  getFileSize: {
    title: 'getFileSize',
    description: 'Formats a byte count into a human-readable file size — bytes, KB, MB or GB — rounded to a whole number or a given precision.'
  },
  validateFileList: {
    title: 'validateFileList',
    description: 'Validates a FileList against a max size, accepted file types and a file-count limit, splitting it into accepted and rejected files with per-file error reasons.'
  },
  colorToString: {
    title: 'colorToString',
    description: 'Converts an RGB or HSV color object into a valid CSS color string, with an option to omit a fully-opaque alpha channel.'
  },
};

export const formSubmitEventName = 'form_submit';
