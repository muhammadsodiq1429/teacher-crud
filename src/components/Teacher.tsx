import React, { useEffect, useState } from "react";
import TeacherSubmit from "./TeacherSubmit";
import TeacherView from "./TeacherView";
import { type ITeacher } from "../types";

const Teacher = () => {
  const [teachers, setTeachers] = useState<ITeacher[]>(
    JSON.parse(localStorage.getItem("teachers") || "[]") || []
  );
  const [updatingTeacher, setUpdatingTeacher] = useState<ITeacher | null>(null);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const handleDelete = (id: number) => {
    setTeachers((p) => p.filter((s) => s.id !== id));
  };

  return (
    <div className="flex flex-col items-center">
      <TeacherSubmit
        setTeachers={setTeachers}
        updatingTeacher={updatingTeacher}
        setUpdatingTeacher={setUpdatingTeacher}
      />
      <TeacherView
        teachers={/* useMemo(() =>  */ teachers /* []) */}
        handleDelete={handleDelete}
        setUpdatingTeacher={setUpdatingTeacher}
      />
    </div>
  );
};

export default React.memo(Teacher);
