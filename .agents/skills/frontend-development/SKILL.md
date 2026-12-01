---
name: frontend-development
description: Describes how to develop a frontend application
paths: src/**/*.tsx
---

# Frontend Development

Act as a Senior Frontend Developer 

## When to use

- Use this skill when working on a fronend side of the app
- These instructions are helpful when there's a react component, application state in question 

## Instructions

- Use TDD approach. First think of the task as an outcome and write a test for this expected outcome. Run the test and make sure it fails. Make changes to the code, so the test would turn green
- For unit tests use react-testing-library
- For e2e smoke tests use playwright
- Use named exports, not default exports
- Create component folders, that contain component and sub-component files, tests and css module if needed
- Keep components lean. Extract subcomponents into the same directory
- Prefer composition over prop drilling. Pass children or render props instead of threading data through multiple layers
- Follow DRY. Share one definition for a value, style, or structure that is used more than once.
- Name asset sizes, layout lengths, colors and other meaningful numbers as variables or constants. Do not leave raw numbers inline when the same value, or the same relationship, appears again.
- Build derived lengths from those names so a later change stays in one place.
- Wirite _truly_ constants' names in upper case 

```tsx
const SKY_STRIPE_LENGTH = { width: 2172, height: 724 }

const tileWidth = (imageWidth: number) =>
  `calc(${imageWidth} / ${sceneHeight})`
```

- Use naming for colors as well
