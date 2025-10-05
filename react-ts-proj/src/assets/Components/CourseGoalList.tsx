import CourseGoal from "./CourseGoal";
import { type Goals } from "../../App";

export type deleteGoal = {
  handleDelte: (id: number) => void;
};
type Goallist = deleteGoal & {
  goals: Goals[];
};

const CourseGoalList = ({ goals, handleDelte }: Goallist) => {
  return (
    <ul>
      {goals.map((goal) => (
        <li key={goal.id}>
          <CourseGoal id={goal.id} title={goal.title} handleDelte={handleDelte}>
            <p>{goal.desc}</p>
          </CourseGoal>
        </li>
      ))}
    </ul>
  );
};

export default CourseGoalList;
