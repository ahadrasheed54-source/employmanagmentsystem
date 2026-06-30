
export enum Department {
  Engineering = "Engineering",
  Sales = "Sales",
  Marketing = "Marketing",
  HR = "HR",
  Finance = "Finance",
}


export interface Employee {
  id: number;
  name: string;
  department: string; 
  salary: number;
  isActive: boolean;
}
