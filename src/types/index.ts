export interface ITeacher {
  id: number;
  full_name: string;
  age: string;
  address: string;
  salary: string;
  phone: string;
}

export interface IInput {
  id: number;
  type: string;
  placeholder: string;
  name: "full_name" | "age" | "address" | "salary" | "phone";
}
