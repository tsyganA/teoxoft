/**
 * Employee Store (Pinia)
 * 
 * This store manages all employee-related state and data operations.
 * It serves as the MODEL layer in the MVC architecture.
 * 
 * MVC Role: MODEL
 * - Stores the employee data (state)
 * - Provides getters for computed data access
 * - Provides actions for data manipulation (CRUD operations)
 * 
 * The store is reactive - any component using it will automatically
 * update when the data changes.
 */

import { defineStore } from 'pinia';
import type { Employee } from '~/types/employee';

/**
 * Store state interface
 * Defines the shape of the store's reactive state
 */
interface EmployeeState {
  /** Array of all employees */
  employees: Employee[];
  
  /** Loading state for async operations */
  isLoading: boolean;
  
  /** Error message if any operation fails */
  error: string | null;
}

/**
 * Main Employee Store
 * 
 * Usage in components:
 * ```
 * const employeeStore = useEmployeeStore();
 * const employees = employeeStore.employees;
 * employeeStore.addEmployee(newEmployee);
 * ```
 */
export const useEmployeeStore = defineStore('employees', {
  /**
   * Initial state with sample data
   * In a real app, this would be fetched from an API
   */
  state: (): EmployeeState => ({
    employees: [
      // Sample data for demonstration
      {
        id: 'emp_1',
        firstName: 'Иван',
        lastName: 'Петров',
        experience: 5,
        age: 30,
        address: 'г. Москва, ул. Ленина, д. 10'
      },
      {
        id: 'emp_2',
        firstName: 'Анна',
        lastName: 'Сидорова',
        experience: 3,
        age: 25,
        address: 'г. Санкт-Петербург, пр. Невский, д. 50'
      },
      {
        id: 'emp_3',
        firstName: 'Михаил',
        lastName: 'Козлов',
        experience: 8,
        age: 35,
        address: 'г. Казань, ул. Баумана, д. 25'
      }
    ],
    isLoading: false,
    error: null
  }),

  /**
   * Getters - computed properties derived from state
   * These provide filtered/sorted views of the data
   */
  getters: {
    /**
     * Returns total count of employees
     */
    employeeCount: (state): number => state.employees.length,

    /**
     * Returns employees sorted by last name alphabetically
     */
    employeesSortedByName: (state): Employee[] => {
      return [...state.employees].sort((a, b) => 
        a.lastName.localeCompare(b.lastName, 'ru')
      );
    },

    /**
     * Returns employees sorted by experience (descending)
     */
    employeesSortedByExperience: (state): Employee[] => {
      return [...state.employees].sort((a, b) => b.experience - a.experience);
    },

    /**
     * Finds employee by ID
     * Returns a function that can be called with an ID
     */
    getEmployeeById: (state) => {
      return (id: string): Employee | undefined => {
        return state.employees.find(emp => emp.id === id);
      };
    },

    /**
     * Calculates average experience across all employees
     */
    averageExperience: (state): number => {
      if (state.employees.length === 0) return 0;
      const total = state.employees.reduce((sum, emp) => sum + emp.experience, 0);
      return Math.round(total / state.employees.length * 10) / 10;
    },

    /**
     * Calculates average age across all employees
     */
    averageAge: (state): number => {
      if (state.employees.length === 0) return 0;
      const total = state.employees.reduce((sum, emp) => sum + emp.age, 0);
      return Math.round(total / state.employees.length * 10) / 10;
    }
  },

  /**
   * Actions - methods that modify the state
   * All data mutations should go through actions
   */
  actions: {
    /**
     * Adds a new employee to the store
     * 
     * @param employee - The employee object to add
     * @throws Error if employee with same ID already exists
     */
    addEmployee(employee: Employee): void {
      // Check for duplicate ID
      const exists = this.employees.some(e => e.id === employee.id);
      if (exists) {
        throw new Error(`Employee with ID ${employee.id} already exists`);
      }
      
      this.employees.push(employee);
      this.error = null;
    },

    /**
     * Updates an existing employee
     * 
     * @param updatedEmployee - The employee object with updated data
     * @throws Error if employee not found
     */
    updateEmployee(updatedEmployee: Employee): void {
      const index = this.employees.findIndex(e => e.id === updatedEmployee.id);
      
      if (index === -1) {
        throw new Error(`Employee with ID ${updatedEmployee.id} not found`);
      }
      
      // Replace the employee at the found index
      this.employees[index] = { ...updatedEmployee };
      this.error = null;
    },

    /**
     * Removes an employee from the store
     * 
     * @param id - The ID of the employee to remove
     * @throws Error if employee not found
     */
    deleteEmployee(id: string): void {
      const index = this.employees.findIndex(e => e.id === id);
      
      if (index === -1) {
        throw new Error(`Employee with ID ${id} not found`);
      }
      
      this.employees.splice(index, 1);
      this.error = null;
    },

    /**
     * Clears all employees from the store
     * Use with caution!
     */
    clearAllEmployees(): void {
      this.employees = [];
      this.error = null;
    },

    /**
     * Sets an error message
     * 
     * @param message - Error message to display
     */
    setError(message: string): void {
      this.error = message;
    },

    /**
     * Clears the current error
     */
    clearError(): void {
      this.error = null;
    }
  }
});
