import { Employee } from "./employee";

export class EmployeeManager {

  private employees: Employee[] = [];

  public addEmployee(employee: Employee): void {
    const exists = this.employees.some((e) => e.id === employee.id);
    if (exists) {
      console.log(
        `Error: Employee with ID ${employee.id} already exists. Cannot add duplicate.`
      );
      return;
    }
    this.employees.push(employee);
    console.log(`Employee "${employee.name}" (ID: ${employee.id}) added successfully.`);
  }


  public removeEmployee(id: number): void {
    const index = this.employees.findIndex((e) => e.id === id);
    if (index === -1) {
      console.log(`Error: No employee found with ID ${id}.`);
      return;
    }
    const removed = this.employees.splice(index, 1)[0];
    console.log(`Employee "${removed.name}" (ID: ${id}) removed successfully.`);
  }


  public getEmployeeById(id: number): Employee | undefined {
    return this.employees.find((e) => e.id === id);
  }


  public updateSalary(id: number, salary: number): void {
    const employee = this.getEmployeeById(id);
    if (!employee) {
      console.log(`Error: No employee found with ID ${id}. Salary not updated.`);
      return;
    }
    if (salary < 0) {
      console.log(`Error: Salary cannot be negative.`);
      return;
    }
    employee.salary = salary;
    console.log(`Salary for "${employee.name}" (ID: ${id}) updated to ${salary}.`);
  }

  public getActiveEmployees(): Employee[] {
    return this.employees.filter((e) => e.isActive);
  }


  public getAverageSalary(): number {
    if (this.employees.length === 0) return 0;
    const total = this.employees.reduce((sum, e) => sum + e.salary, 0);
    return total / this.employees.length;
  }

 
  public groupByDepartment(): Record<string, Employee[]> {
    const groups: Record<string, Employee[]> = {};
    for (const employee of this.employees) {
      if (!groups[employee.department]) {
        groups[employee.department] = [];
      }
      groups[employee.department].push(employee);
    }
    return groups;
  }

  /**
   * Returns employees sorted by salary.
   * @param ascending - sort order, defaults to ascending (lowest first)
   */
  public sortBySalary(ascending: boolean = true): Employee[] {
    const sorted = [...this.employees].sort((a, b) =>
      ascending ? a.salary - b.salary : b.salary - a.salary
    );
    return sorted;
  }

  /**
   * Filters employees belonging to a specific department.
   */
  public filterByDepartment(department: string): Employee[] {
    return this.employees.filter((e) => e.department === department);
  }

  /**
   * Returns a shallow copy of all employees (active and inactive).
   */
  public getAllEmployees(): Employee[] {
    return [...this.employees];
  }
}
