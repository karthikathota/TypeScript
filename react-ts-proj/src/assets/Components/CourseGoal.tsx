import React, { type ReactNode } from "react";
import type { deleteGoal } from "./CourseGoalList";

type UserProp = deleteGoal & {
  id: number;
  title: string;
  children: ReactNode;
};
const CourseGoal: React.FC<UserProp> = ({
  title,
  id,
  children,
  handleDelte,
}) => {
  return (
    <article>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <button
        onClick={() => {
          handleDelte(id);
        }}
      >
        Delete
      </button>
    </article>
  );
};

export default CourseGoal;
