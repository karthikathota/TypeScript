import { useState } from "react";
import "./App.css";
import Header from "./assets/Components/Header";
import CourseGoalList from "./assets/Components/CourseGoalList";
import NewGoal from "./assets/Components/NewGoal";

export type Goals = {
  title: string;
  desc: string;
  id: number;
};
function App() {
  const [goals, setGoals] = useState<Goals[]>([]);

  function handleAddGoal(goal: string, desc: string) {
    const newGoal = {
      id: Math.random(),
      title: goal,
      desc: desc,
    };

    setGoals((prev) => {
      return [...prev, newGoal];
    });
  }

  function handleDeleteGoal(id: number) {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  }
  return (
    <div>
      <Header title="Goal app" />
      <NewGoal onAddGoal={handleAddGoal} />
      <CourseGoalList goals={goals} handleDelte={handleDeleteGoal} />
    </div>
  );
}

export default App;
