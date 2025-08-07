import React, {
  type Dispatch,
  type FC,
  type FormEvent,
  type SetStateAction,
} from "react";
import { INPUTS } from "../static";
import { useGetInputValue } from "../hooks/getInputValues";
import type { ITeacher } from "../types";

const initialState: ITeacher = {
  id: 0,
  full_name: "",
  age: 0,
  address: "",
  salary: 0,
  phone: "",
};

interface IProps {
  setTeachers: Dispatch<SetStateAction<ITeacher[]>>;
}

const TeacherSubmit: FC<IProps> = ({ setTeachers }: IProps) => {
  const { formData, handleChange, setFormData } =
    useGetInputValue(initialState);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTeachers((p) => [...p, { ...formData, id: Date.now() }]);
    setFormData(initialState);
  };
  console.log("TeacherSubmit render");

  return (
    <form
      action=""
      className="border flex flex-col w-[300px] gap-3 p-4 bg-black rounded-4xl"
      onSubmit={handleSubmit}
    >
      <h1 className="text-white text-2xl mx-auto font-semibold">Teacher</h1>
      {INPUTS.map((input) => (
        <input
          key={input.id}
          type={input.type}
          placeholder={input.placeholder}
          name={input.name}
          id={input.name}
          className="border py-1 px-1.5 bg-white rounded-4xl"
          onChange={handleChange}
          value={formData[input.name]}
        />
      ))}
      <button className="border py-1 px-1.5 bg-white rounded-4xl">Add</button>
    </form>
  );
};

export default React.memo(TeacherSubmit);
