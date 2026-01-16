# Zed React Snippets (Ikram)

![Installs](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.zed.dev%2Fextensions%2Freact-snippets-ikram&query=%24.data%5B%3A1%5D.download_count&style=for-the-badge&label=INSTALLS&color=green)

This Zed extension brings a collection of **React**, **Redux**, **React Native**, and related **ES7+** snippets — converted and adapted from the popular VS Code extension ["ES7+ React/Redux/React-Native snippets"](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets).

Full list of available snippets (original reference):  
→ [Snippets Documentation](https://github.com/r5n-labs/vscode-react-javascript-snippets/blob/master/docs/Snippets.md)

## Features

- Classic React component snippets (`rfc`, `rfce`, `rafce`, etc.)
- Hooks (`useState → uss`, `useEffect → uef`, etc.)
- Redux (`redux → redux`, actions, reducers)
- React Native components & styles
- Many more (prop types, contexts, HOCs, etc.)

Currently optimized for **JavaScript** and **JSX** files (`.js`, `.jsx`).

## Installation

Install directly from the Zed extension store:

1. Open Zed
2. Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on macOS) to open Extensions
3. Search for **React/Redux/React-Native Snippets (Ikram)** or just **react-snippets-ikram**
4. Click **Install**

## Usage

Snippets are triggered by typing the prefix and pressing `Tab` (or your configured completion key).

**Example** — type `rfc` + `Tab` in a `.jsx` or `.js` file:

```tsx
import React from 'react'

export default function ComponentName() {
  return (
    <div>First component</div>
  )
}
