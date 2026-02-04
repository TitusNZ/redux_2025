# Redux Demo 2025

A beginner-friendly demonstration of **Redux** with **React 18**, featuring modern tooling and best practices. This project serves as both a learning resource and a reference implementation.

## Tech Stack

| Category | Technology |
|----------|------------|
| UI Library | React 18 |
| State Management | Redux Toolkit + React-Redux |
| Bundler | Webpack 5 |
| CSS Build | PostCSS |
| Styling System | Tailwind CSS |
| Style Authoring | Vanilla Extract |
| Code Quality | ESLint, Prettier |
| Testing | Jest + React Testing Library |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd redux_2025

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:3000`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint and fix issues |
| `npm run format` | Format code with Prettier |
| `npm test` | Run Jest tests |

## Project Structure

```
redux_2025/
├── config/                    # Webpack configurations
│   ├── webpack.common.js      # Shared config
│   ├── webpack.dev.js         # Development config
│   └── webpack.prod.js        # Production config
├── src/
│   ├── app/
│   │   ├── store.js           # Redux store configuration
│   │   └── hooks.js           # Custom Redux hooks
│   ├── features/
│   │   ├── counter/           # Counter feature (basic)
│   │   │   ├── counterSlice.js
│   │   │   ├── Counter.jsx
│   │   │   └── counter.css.ts
│   │   └── todos/             # Todos feature (async)
│   │       ├── todosSlice.js
│   │       ├── TodoList.jsx
│   │       ├── TodoItem.jsx
│   │       └── todos.css.ts
│   ├── components/            # Shared components
│   ├── styles/
│   │   ├── theme.css.ts       # Vanilla Extract theme
│   │   └── global.css         # Tailwind + global styles
│   ├── App.jsx
│   └── index.jsx              # Entry point
└── __tests__/                 # Test files
```

## Redux Concepts Explained

### What is Redux?

Redux is a predictable state container for JavaScript applications. It helps you write applications that behave consistently and are easy to test.

### Core Concepts

#### 1. Store

The **store** is the single source of truth for your application's state. It's created using `configureStore` from Redux Toolkit:

```javascript
// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
```

#### 2. Slices

A **slice** is a collection of Redux reducer logic and actions for a single feature. Redux Toolkit's `createSlice` automatically generates action creators:

```javascript
// src/features/counter/counterSlice.js
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;  // Immer allows "mutating" syntax
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
```

#### 3. Using Redux in Components

Connect components to Redux using hooks:

```javascript
import { useSelector, useDispatch } from 'react-redux';
import { increment } from './counterSlice';

function Counter() {
  // Read state
  const count = useSelector((state) => state.counter.value);
  
  // Get dispatch function
  const dispatch = useDispatch();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}
```

#### 4. Async Operations with Thunks

For async operations, use `createAsyncThunk`:

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async () => {
    const response = await fetch('/api/todos');
    return response.json();
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  },
});
```

### Redux Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                      Redux Store                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                     State                        │   │
│  │  { counter: { value: 0 }, todos: { items: [] }} │   │
│  └─────────────────────────────────────────────────┘   │
└───────────────────────────┬─────────────────────────────┘
                            │
            ┌───────────────┴───────────────┐
            │                               │
            ▼                               │
    ┌───────────────┐               ┌───────────────┐
    │   useSelector │               │   dispatch()  │
    │  (read state) │               │ (send action) │
    └───────┬───────┘               └───────┬───────┘
            │                               │
            │         ┌─────────┐           │
            └────────►│Component│◄──────────┘
                      │  (UI)   │
                      └────┬────┘
                           │
                    User Interaction
                    (click, input)
```

## Styling Architecture

This project demonstrates a modern styling approach combining three tools:

### PostCSS (CSS Build Helper)

PostCSS processes all CSS files, applying:
- **Autoprefixer**: Adds vendor prefixes automatically
- **Tailwind**: Processes utility classes

### Tailwind CSS (Styling System)

Use Tailwind for rapid prototyping and layout:

```jsx
<div className="flex items-center gap-4 p-6 bg-white rounded-lg shadow-md">
  <h1 className="text-2xl font-bold text-gray-800">Title</h1>
</div>
```

### Vanilla Extract (Style Authoring)

Use Vanilla Extract for component-specific, type-safe styles:

```typescript
// counter.css.ts
import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

export const button = style({
  padding: vars.space.md,
  background: vars.colors.primary500,
  borderRadius: vars.borderRadius.md,
  ':hover': {
    transform: 'translateY(-2px)',
  },
});
```

### When to Use What?

| Use Case | Tool |
|----------|------|
| Layout, spacing, quick styles | Tailwind CSS |
| Complex animations, component styles | Vanilla Extract |
| Shared design tokens | Vanilla Extract `createGlobalTheme` |

## Features Demonstrated

### Counter (Basic)

- Synchronous state updates
- `increment`, `decrement`, `reset` actions
- Action history tracking
- Vanilla Extract animations

### Todo List (Intermediate)

- Async data fetching with `createAsyncThunk`
- Loading states (`idle`, `loading`, `succeeded`, `failed`)
- Filtering (all, active, completed)
- Complex state updates

## Redux DevTools

Redux Toolkit automatically enables **Redux DevTools** in development. Install the browser extension to:

- Inspect state at any point in time
- See dispatched actions and their payloads
- Time-travel debug by replaying actions
- Export/import state for debugging

## Learn More

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React-Redux Documentation](https://react-redux.js.org/)
- [Vanilla Extract Documentation](https://vanilla-extract.style/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## License

MIT
