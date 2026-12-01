# React GFMD

React GFMD is a React rich-text editor for GitHub Flavored Markdown, with
Markdown source available for controlled editing and round-tripping.

## Installation

Install the package in a React application with React and React DOM 17-19 and
the package's peer dependencies:

```sh
npm install react-gfmd
```

## Quick start

Import the package stylesheet and render the editor with a Markdown `value` and
repository `context`:

```tsx
import { useState } from "react";
import { GFMarkdownEditor } from "react-gfmd";
import "react-gfmd/styles.css";

export function MarkdownField() {
  const [markdown, setMarkdown] = useState("# Hello, Markdown!\n");

  return (
    <GFMarkdownEditor
      context={{ owner: "octocat", repo: "hello-world" }}
      onChange={setMarkdown}
      value={markdown}
    />
  );
}
```

Treat `value` as the source of truth: feed each `onChange` value back into
state. When your application changes `value` externally, the editor updates to
that Markdown.

## Compatibility

GFM specification features and GitHub rendering extensions are separate
compatibility targets. See the [compatibility guide](docs/compatibility.md) for
the documented behavior and limitations; this package does not claim complete
GitHub rendering parity.
