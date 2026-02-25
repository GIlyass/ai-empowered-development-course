# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an **AI Empowered Development Course** repository containing:
1. A simple vanilla JavaScript todo application used as a learning project
2. Course materials (in `/Course Material`) that teach AI-assisted development practices with Claude and Claude Code

The todo app demonstrates core features like adding/toggling/deleting todos and filtering by status.

## Common Development Commands

```bash
# Development
npm run dev              # Start Vite dev server on http://localhost:5173

# Building
npm run build            # Build for production
npm run preview          # Preview production build locally

# Linting
npm run lint             # Run both ESLint and Stylelint
npm run lint:js          # Run ESLint only on main.js
npm run lint:css         # Run Stylelint only on styles.css
npm run lint:fix         # Auto-fix linting issues in both JS and CSS
```

## Project Structure

- `main.js` - Main application logic (todo CRUD operations, filtering, rendering)
- `index.html` - Entry point with basic structure
- `styles.css` - Application styling
- `vite.config.js` - Vite build configuration (port 5173, auto-open browser)
- `/Course Material` - Educational modules and learning materials

## Code Standards

The project enforces strict linting rules via ESLint and Stylelint:

**JavaScript Standards:**
- Single quotes (no double quotes)
- 4-space indentation
- Semicolons required (no ASI)
- `const`/`let` only (no `var`)
- Strict equality (`===`, `!==`)
- No unused variables or undefined references
- No console logs in production (warn level)

**CSS Standards:**
- Uses Stylelint with standard config
- Enforces valid properties and selectors
- No empty blocks or invalid hex colors

## Application Architecture

The todo application has two main features:

1. **Todo Management** (`addTodo()`, `toggleTodo()`, `deleteTodo()`, `renderTodos()`):
   - Maintains a `todos` array with objects containing `id`, `text`, and `completed` properties
   - Uses an incrementing `nextId` for generating unique IDs
   - Escapes HTML using `escapeHtml()` utility to prevent XSS

2. **Filtering** (`setFilter()`, `getFilteredTodos()`):
   - Supports three filter modes: 'all', 'active', 'completed'
   - Updates button styling to show active filter
   - Re-renders filtered results when filter changes

3. **VibeKanban Integration** (`initVibeKanban()`):
   - Renders a kanban companion tool into the page
   - Initialized via `VibeKanbanWebCompanion` from external dependency

All event listeners are wired up on DOM load, with todos persisted in memory (not localStorage).

## Dependencies

- **vite** - Build tool and dev server
- **eslint** - JavaScript linting
- **stylelint** - CSS linting
- **vibe-kanban-web-companion** - Kanban board companion tool
