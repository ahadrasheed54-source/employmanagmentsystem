import { Employee, Department } from "./employee";
import { EmployeeManager } from "./employeeManager";
import { findById } from "./utils";

const manager = new EmployeeManager();

const sampleEmployees: Employee[] = [
  { id: 1, name: "Alice Khan", department: Department.Engineering, salary: 95000, isActive: true },
  { id: 2, name: "Bilal Ahmed", department: Department.Sales, salary: 60000, isActive: true },
  { id: 3, name: "Sara Malik", department: Department.Engineering, salary: 105000, isActive: false },
  { id: 4, name: "Usman Raza", department: Department.Marketing, salary: 70000, isActive: true },
  { id: 5, name: "Hira Tariq", department: Department.HR, salary: 55000, isActive: true },
];

console.log("=== Adding Employees ===");
sampleEmployees.forEach((emp) => manager.addEmployee(emp));

console.log("\n=== Attempting to Add Duplicate ID ===");
manager.addEmployee({ id: 1, name: "Duplicate Alice", department: Department.Sales, salary: 50000, isActive: true });

console.log("\n=== Get Employee by ID (3) ===");
console.log(manager.getEmployeeById(3));

console.log("\n=== Get Employee by ID (Non-existent: 99) ===");
console.log(manager.getEmployeeById(99));

console.log("\n=== Update Salary ===");
manager.updateSalary(2, 65000);
manager.updateSalary(99, 100000); // should fail gracefully

console.log("\n=== Active Employees ===");
console.log(manager.getActiveEmployees());

console.log("\n=== Remove Employee (ID: 5) ===");
manager.removeEmployee(5);
manager.removeEmployee(50); // should fail gracefully

console.log("\n=== Average Salary ===");
console.log(`Average Salary: ${manager.getAverageSalary().toFixed(2)}`);

console.log("\n=== Department-wise Grouping ===");
console.log(manager.groupByDepartment());

console.log("\n=== Employees Sorted by Salary (Ascending) ===");
console.log(manager.sortBySalary(true));

console.log("\n=== Employees Sorted by Salary (Descending) ===");
console.log(manager.sortBySalary(false));

console.log("\n=== Filter by Department: Engineering ===");
console.log(manager.filterByDepartment(Department.Engineering));

console.log("\n=== Bonus: Generic findById Utility ===");
const allEmployees = manager.getAllEmployees();
console.log(findById(allEmployees, 4));
