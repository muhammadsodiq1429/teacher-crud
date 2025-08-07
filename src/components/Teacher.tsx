import React, { useEffect, useState } from "react";
import TeacherSubmit from "./TeacherSubmit";
import TeacherView from "./TeacherView";
import { type ITeacher } from "../types";

const Teacher = () => {
  const [teachers, setTeachers] = useState<ITeacher[]>(
    JSON.parse(localStorage.getItem("teachers") || "[]") || []
  );
  // const [updatingTeacher, setUpdatingTeacher] = useState();

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const handleDelete = (id: number) => {
    setTeachers((p) => p.filter((s) => s.id !== id));
  };
  // const handleUpdate = (teacher: ITeacher) => {
  //   setUpdatingTeacher(teacher);
  // };

  return (
    <div className="flex flex-col items-center">
      <TeacherSubmit setTeachers={setTeachers} />
      <TeacherView
        teachers={/* useMemo(() =>  */ teachers /* []) */}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default React.memo(Teacher);
