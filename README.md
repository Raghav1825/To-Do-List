# To‑Do List (Vite + React)

A simple frontend-only To‑Do List built with React and Vite. You can add tasks, delete them, and reorder them using Move Up/Down buttons. All data lives only in memory and is lost on reload (no localStorage or backend).

## 🚀 Features

- Add new tasks with an input field and an "Add" button.
- Delete individual tasks with the "Delete Task" button.
- Move a task up or down in the list using "Move Up" / "Move Down".
- Pure frontend: no backend, no API calls, no localStorage.

## 🛠 Tech Stack

- React (with `useState` hooks)
- Vite (build tool and dev server)
- JavaScript (ES6+)
- HTML and CSS (via CSS classes)

## 📦 Project Structure (Vite)

Assuming a standard React + Vite setup (`npm create vite@latest` → choose `react` → `javascript`):

- `src/ToDoList.jsx` – the To‑Do List component (code you shared)
- `src/App.jsx` – root component that imports and renders `ToDoList`
- `src/main.jsx` – Vite entry point that renders `App` into `#root`
- `index.html` – Vite’s HTML template
- CSS added in a stylesheet (e.g., `src/index.css` or a separate file)

## 🚀 How to Run (Vite)

1. Create the file `src/ToDoList.jsx` and paste your code:

   ```jsx
   import React, { useState } from 'react'

   function ToDoList() {
     // ... your existing code here
   }

   export default ToDoList;
