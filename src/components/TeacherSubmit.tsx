import React, {
  useEffect,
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
  age: "",
  address: "",
  salary: "",
  phone: "",
};

export interface IProps {
  setTeachers: Dispatch<SetStateAction<ITeacher[]>>;
  updatingTeacher: ITeacher | null;
  setUpdatingTeacher: Dispatch<SetStateAction<ITeacher | null>>;
}

const TeacherSubmit: FC<IProps> = ({
  setTeachers,
  updatingTeacher,
  setUpdatingTeacher,
}: IProps) => {
  const { formData, handleChange, setFormData } =
    useGetInputValue(initialState);

  useEffect(() => {
    if (updatingTeacher) {
      setFormData(updatingTeacher);
    }
  }, [setFormData, updatingTeacher]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (updatingTeacher) {
      console.log(formData.id);
      setTeachers((p) =>
        p.map((s) => (s.id === updatingTeacher.id ? { ...s, ...formData } : s))
      );
      setUpdatingTeacher(null);
    } else {
      setTeachers((p) => [...p, { ...formData, id: Date.now() }]);
    }
    setFormData(initialState);
  };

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
          required
        />
      ))}
      <button className="border py-1 px-1.5 bg-white rounded-4xl">
        {updatingTeacher ? "Save" : "Add"}
      </button>
    </form>
  );
};

export default React.memo(TeacherSubmit);
