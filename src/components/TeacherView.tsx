import React, { type Dispatch, type FC, type SetStateAction } from "react";
import type { ITeacher } from "../types";

interface IProps {
  teachers: ITeacher[];
  handleDelete: (id: number) => void;
  setUpdatingTeacher: Dispatch<SetStateAction<ITeacher | null>>;
}

const TeacherView: FC<IProps> = ({
  teachers,
  handleDelete,
  setUpdatingTeacher,
}: IProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {teachers.map((teacher) => (
        <div
          key={teacher.id}
          className="bg-white shadow-md rounded-xl p-5 border border-gray-200 h-auto"
        >
          <h2 className="text-xl font-semibold mb-2">{teacher.full_name}</h2>
          <p className="text-gray-600 text-sm mb-1">
            <span className="font-medium">Age:</span> {teacher.age}
          </p>
          <p className="text-gray-600 text-sm mb-1">
            <span className="font-medium">Address:</span> {teacher.address}
          </p>
          <p className="text-gray-600 text-sm mb-1">
            <span className="font-medium">Phone:</span> {teacher.phone}
          </p>
          <p className="text-gray-800 font-medium mt-2">
            Salary: ${teacher.salary.toLocaleString()}
          </p>
          <div className="mt-4 flex gap-5">
            <button
              className="text-red-600 cursor-pointer"
              onClick={() => handleDelete(teacher.id)}
            >
              delete
            </button>
            <button
              className="text-blue-600 cursor-pointer"
              onClick={() => setUpdatingTeacher(teacher)}
            >
              update
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(TeacherView);
