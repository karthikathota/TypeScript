import React, { type FC } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

type AddGoalProps = {
  onAddGoal: (goal: string, desc: string) => void;
};

type FormValues = {
  goal: string;
  desc: string;
};

const NewGoal: FC<AddGoalProps> = ({ onAddGoal }) => {
  const { register, handleSubmit, reset } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onAddGoal(data.goal, data.desc);
    reset(); // clears the form
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <p>
        <label htmlFor="goalInput">
          Your Goal:
          <input
            id="goalInput"
            type="text"
            {...register("goal", { required: true })}
          />
        </label>
        <label htmlFor="desc">
          Description:
          <input
            id="desc"
            type="text"
            {...register("desc", { required: true })}
          />
        </label>
      </p>
      <button type="submit">Submit</button>
    </form>
  );
};

export default NewGoal;
