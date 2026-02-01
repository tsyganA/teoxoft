/**
 * Employee Type Definitions
 * 
 * This file defines the data structures (Models) for the Employee entity.
 * Part of the Model layer in MVC architecture.
 * 
 * MVC Role: MODEL
 * - Defines the shape of employee data
 * - Used throughout the application for type safety
 */

/**
 * Main Employee interface
 * Represents a single employee record with all required fields
 */
export interface Employee {
  /** Unique identifier for the employee */
  id: string;
  
  /** Employee's first name */
  firstName: string;
  
  /** Employee's last name */
  lastName: string;
  
  /** Years of work experience */
  experience: number;
  
  /** Employee's age in years */
  age: number;
  
  /** Employee's residential address */
  address: string;
}

/**
 * Form data for creating/editing employees
 * Used in forms to capture user input before validation
 */
export interface EmployeeFormData {
  firstName: string;
  lastName: string;
  experience: number | string;
  age: number | string;
  address: string;
}

/**
 * Validation errors for employee form
 * Maps field names to error messages
 */
export interface EmployeeFormErrors {
  firstName?: string;
  lastName?: string;
  experience?: string;
  age?: string;
  address?: string;
}

/**
 * Creates a new empty form data object with default values
 * Factory function for initializing forms
 */
export function createEmptyFormData(): EmployeeFormData {
  return {
    firstName: '',
    lastName: '',
    experience: '',
    age: '',
    address: ''
  };
}

/**
 * Converts form data to Employee object
 * Used when saving form data to the store
 * 
 * @param formData - The form data to convert
 * @param id - Optional ID (generated if not provided)
 * @returns Complete Employee object
 */
export function formDataToEmployee(formData: EmployeeFormData, id?: string): Employee {
  return {
    id: id || generateEmployeeId(),
    firstName: formData.firstName.trim(),
    lastName: formData.lastName.trim(),
    experience: Number(formData.experience),
    age: Number(formData.age),
    address: formData.address.trim()
  };
}

/**
 * Converts Employee object to form data
 * Used when editing an existing employee
 * 
 * @param employee - The employee to convert
 * @returns Form data object
 */
export function employeeToFormData(employee: Employee): EmployeeFormData {
  return {
    firstName: employee.firstName,
    lastName: employee.lastName,
    experience: employee.experience,
    age: employee.age,
    address: employee.address
  };
}

/**
 * Generates a unique ID for new employees
 * Uses timestamp + random string for uniqueness
 */
function generateEmployeeId(): string {
  return `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
