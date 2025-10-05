## React + TypeScript Goal App

A simple goals tracker built with React, TypeScript, Vite, and react-hook-form. You can add goals with a short description and delete them from the list.

### Tech Stack

- **React + TypeScript**: Component-based UI with strong typing
- **Vite**: Fast dev server and build tool
- **react-hook-form**: Lightweight form management

### Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

### Project Structure

```
src/
  App.tsx                  # App state and composition
  assets/Components/
    Header.tsx             # App header/title
    NewGoal.tsx            # Form to add a new goal
    CourseGoal.tsx         # Renders a single goal item
    CourseGoalList.tsx     # Lists all goals
```

### How It Works

- **App (`src/App.tsx`)**

  - Maintains the list of goals in state: `Goals[]` with `id`, `title`, and `desc`.
  - Exposes handlers to add and delete goals and passes them down as props.
  - Composes the UI using `Header`, `NewGoal`, and `CourseGoalList`.

- **Header (`src/assets/Components/Header.tsx`)**

  - Simple presentational component that displays the app title via the `title` prop.

- **NewGoal (`src/assets/Components/NewGoal.tsx`)**

  - Form component using `react-hook-form` to capture a goal `title` and `desc`.
  - On submit, calls `onAddGoal(goal, desc)` received from `App` and resets the form.

- **CourseGoal (`src/assets/Components/CourseGoal.tsx`)**

  - Displays an individual goal: shows `title` and the `children` description.
  - Receives `id` and a deletion handler `handleDelte(id)` to remove the goal.

- **CourseGoalList (`src/assets/Components/CourseGoalList.tsx`)**
  - Renders a `<ul>` of goals using `CourseGoal` for each item.
  - Receives the `goals` array and the same `handleDelte` function to pass to items.

### Available Scripts

- **npm run dev**: Start Vite dev server
- **npm run build**: Type-check and create a production build
- **npm run preview**: Preview the production build locally
- **npm run lint**: Run ESLint

### Notes

- The delete handler prop is currently named `handleDelte` across components for consistency with the code; you may rename it to `handleDelete` in a small refactor.
