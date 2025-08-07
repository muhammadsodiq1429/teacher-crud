export interface ITeacher {
  id: number;
  full_name: string;
  age: number;
  address: string;
  salary: number;
  phone: string;
}

export interface IInput {
  id: number;
  type: string;
  placeholder: string;
  name: "full_name" | "age" | "address" | "salary" | "phone";
}
