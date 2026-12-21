<p align="center">
  <img src="https://raw.githubusercontent.com/nishkohli96/rhf-mui-components/refs/heads/main/apps/rhf-mui-docs/public/logo.svg" width="200" />
</p>

<h1>@nish1896/rhf-mui-components</h1>

<p>
  <img alt="NPM Version" src="https://img.shields.io/npm/v/%40nish1896%2Frhf-mui-components" />
  <img alt="NPM Downloads" src="https://img.shields.io/npm/dt/%40nish1896%2Frhf-mui-components" />
  <img alt="NPM Downloads Per Month" src="https://img.shields.io/npm/dm/%40nish1896%2Frhf-mui-components?color=%23e0e063" />
  <img alt="GitHub Release Date" src="https://img.shields.io/github/release-date/nishkohli96/rhf-mui-components" />
  <img alt="TypeScript Strict" src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-blue.svg" />
</p>

<p>
  <b>A suite of 25+ production-ready <a href="https://mui.com/">Material UI</a> components for <a href="https://react-hook-form.com/">react-hook-form</a> — fully typed, tree-shakable, and built to cut form boilerplate down to a handful of props.</b>
</p>

> ⚡ **Powered by [Mui-Components](https://mui-components-docs.nishkohli.in)**
>
> Every component delegates its rendering and core logic to **[@nish1896/mui-components](https://www.npmjs.com/package/@nish1896/mui-components)** - born from this project, now used internally as its rendering engine.
>
> Worth checking out if:
> - You're building forms with plain React state or any other form library
> - You want Material UI components for common fields, pre-wired, without writing the binding logic yourself

## ✨ Features

- Each component is fully functional with just 2-3 props — core logic handled internally.
- Style individual components or apply global styles via [ConfigProvider](https://rhf-mui-components.nishkohli.in/customization#configprovider).
- Includes well-configured unique components like [Phone Input](https://rhf-mui-components.nishkohli.in/components/misc/RHFPhoneInput), [Country Select](https://rhf-mui-components.nishkohli.in/components/mui/RHFCountrySelect), [File Uploader](https://rhf-mui-components.nishkohli.in/components/mui/RHFFileUploader) and [Tags Input](https://rhf-mui-components.nishkohli.in/components/mui/RHFTagsInput), saving development time for specific use cases.
- Provides full control over value validation and transformation before updates are committed to form state.
- Comprehensive docs showcasing multiple variations for each component.

## 📦 Installation

```bash
npm install @nish1896/rhf-mui-components react-hook-form @mui/material @mui/x-date-pickers
```

`react-hook-form`, `@mui/material` and `@mui/x-date-pickers` are peer dependencies — `v4` supports MUI `v6` and `v7`.

Need MUI `v5`? Stick with the latest `v3` release instead.

```tsx
import { useForm } from 'react-hook-form';
import RHFTextField from '@nish1896/rhf-mui-components/mui/textfield';

function ProfileForm() {
  const { control, handleSubmit } = useForm({
    defaultValues: { name: '' }
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <RHFTextField
        name="name"
        control={control}
      />
    </form>
  );
}
```

## Explore and Get Started

### 📖 Documentation
Full setup instructions, API references, and examples for every component:

👉 [Documentation Website](https://rhf-mui-components.nishkohli.in/)

### 🎮 Interactive Demos
Try out the form components live, no install required:

👉 [Live Demo Examples](https://rhf-mui-components-examples.nishkohli.in/)

### 🧪 Playgrounds

Spin up an editable sandbox in your browser — fork it and experiment freely:

[![StackBlitz: v4 Playground](https://img.shields.io/badge/StackBlitz-v4%20Playground-1269D3?logo=stackblitz&logoColor=white)](https://stackblitz.com/github/nishkohli96/rhf-mui-components/tree/v4-examples)
[![StackBlitz: v3 Playground](https://img.shields.io/badge/StackBlitz-v3%20Playground-1269D3?logo=stackblitz&logoColor=white)](https://stackblitz.com/github/nishkohli96/rhf-mui-components/tree/v3-examples)

## 🛠️ Local Development

This is a `pnpm` monorepo — the published package lives in `packages/rhf-mui-components`, with a demo app and docs site in `apps/`.

Run the setup script:

```bash
bash scripts/setup.sh
```

This will:

- Install `node_modules` in the workspace root.
- Build the `@nish1896/rhf-mui-components` package.
- Add this package as a dependency in `@nish1896/rhf-mui-demo` to test new and existing components.

After making changes to the package, rebuild it with:

```bash
pnpm lib
```

## 🤝 Contributing

This project has been an individual effort so far, and I'd love to invite collaborators — whether that's a new component, a doc improvement, or a bug fix. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the branch naming convention and release process, and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) for community guidelines.

Feel free to reach out directly at [nishantkohli96@gmail.com](mailto:nishantkohli96@gmail.com).

You can also check out my [eslint config](https://www.npmjs.com/package/@nish1896/eslint-flat-config) to format and prettify your JavaScript/TypeScript code.

## 🌟 Sponsors

No active sponsors right now. If this library saves you time, you can [become a sponsor](https://buymeacoffee.com/nish1896).

### Past sponsors

<a href="https://www.linkedin.com/in/eramakanth/" target="_blank" title="Eramakanth">
  <img
    src="https://raw.githubusercontent.com/nishkohli96/rhf-mui-components/refs/heads/version-5/apps/rhf-mui-docs/public/sponsors/ramakant.jpeg"
    width="40"
    height="40"
    style="border-radius: 50%;"
    alt="Ramakanth Evani"
  />
</a>

## License

MIT © [Nishant Kohli](https://github.com/nishkohli96)
