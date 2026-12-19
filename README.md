# Context API Practice

A lightweight React practice project built to explore and demonstrate global state management using the **React Context API** without prop drilling.

## Live Demo
[View Live App](https://sk-nayaz.github.io/context-api)

## What This Project Covers
* **Auth Flow (`LoginContext`):** Shares `username`, `showprofile`, `setUsername`, and `setShowprofile` across sibling components (`Login` and `Profile`).
* **Theme Switching (`ThemeContext`):** Nested provider pattern toggling between light and dark modes across the entire app.
* **Custom UI Touches:** Animated gradient button shimmer and a cursor-reactive snowfall trail.

## Why Context API?
In standard React, passing state down through deeply nested components leads to prop drilling—forcing intermediate components to forward props they don't use. Context API solves this by wrapping the component tree in a `<Provider>` so any child component can read or update shared state directly with `useContext`.

## Project Structure
```text
src/
├── components/
│   ├── Login.js
│   ├── Profile.js
│   └── SnowfallCursor.js
├── contexts/
│   ├── loginContext.js
│   └── themeContext.js
├── App.css
└── App.js
