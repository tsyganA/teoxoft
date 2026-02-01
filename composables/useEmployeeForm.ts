/**
 * Employee Form Composable (Controller)
 * 
 * This composable handles all form-related business logic including:
 * - Form state management
 * - Validation
 * - Form submission
 * - Reset functionality
 * 
 * MVC Role: CONTROLLER
 * - Receives input from the View (form components)
 * - Validates and processes the input
 * - Communicates with the Model (Pinia store) to update data
 * - Returns state and methods for the View to use
 * 
 * Usage:
 * ```
 * const { formData, errors, isValid, validate, resetForm, submitForm } = useEmployeeForm();
 * ```
 */

import { ref, computed, reactive } from 'vue';
import type { Employee, EmployeeFormData, EmployeeFormErrors } from '~/types/employee';
import { createEmptyFormData, formDataToEmployee, employeeToFormData } from '~/types/employee';
import { useEmployeeStore } from '~/stores/employees';

/**
 * Main composable for employee form management
 * Provides reactive form state, validation, and submission logic
 */
export function useEmployeeForm() {
  // Get the store reference for data operations
  const store = useEmployeeStore();

  // ===== REACTIVE STATE =====
  
  /**
   * Form data - reactive object containing all form fields
   * Initialized with empty values
   */
  const formData = reactive<EmployeeFormData>(createEmptyFormData());

  /**
   * Validation errors for each field
   */
  const errors = reactive<EmployeeFormErrors>({});

  /**
   * ID of the employee being edited (null for new employees)
   */
  const editingId = ref<string | null>(null);

  /**
   * Form submission state
   */
  const isSubmitting = ref(false);

  // ===== COMPUTED PROPERTIES =====

  /**
   * Check if form is in edit mode
   */
  const isEditMode = computed(() => editingId.value !== null);

  /**
   * Check if form has any validation errors
   */
  const hasErrors = computed(() => Object.keys(errors).length > 0);

  /**
   * Check if form is valid (all required fields filled and no errors)
   */
  const isValid = computed(() => {
    return formData.firstName.trim() !== '' &&
           formData.lastName.trim() !== '' &&
           formData.experience !== '' &&
           formData.age !== '' &&
           formData.address.trim() !== '' &&
           !hasErrors.value;
  });

  // ===== VALIDATION METHODS =====

  /**
   * Validates the first name field
   * Rules: Required, min 2 characters, only letters
   */
  function validateFirstName(): boolean {
    const value = formData.firstName.trim();
    
    if (!value) {
      errors.firstName = 'Имя обязательно для заполнения';
      return false;
    }
    
    if (value.length < 2) {
      errors.firstName = 'Имя должно содержать минимум 2 символа';
      return false;
    }
    
    if (!/^[а-яА-ЯёЁa-zA-Z\s-]+$/.test(value)) {
      errors.firstName = 'Имя может содержать только буквы';
      return false;
    }
    
    delete errors.firstName;
    return true;
  }

  /**
   * Validates the last name field
   * Rules: Required, min 2 characters, only letters
   */
  function validateLastName(): boolean {
    const value = formData.lastName.trim();
    
    if (!value) {
      errors.lastName = 'Фамилия обязательна для заполнения';
      return false;
    }
    
    if (value.length < 2) {
      errors.lastName = 'Фамилия должна содержать минимум 2 символа';
      return false;
    }
    
    if (!/^[а-яА-ЯёЁa-zA-Z\s-]+$/.test(value)) {
      errors.lastName = 'Фамилия может содержать только буквы';
      return false;
    }
    
    delete errors.lastName;
    return true;
  }

  /**
   * Validates the experience field
   * Rules: Required, must be a number 0-50
   */
  function validateExperience(): boolean {
    const value = Number(formData.experience);
    
    if (formData.experience === '' || isNaN(value)) {
      errors.experience = 'Стаж обязателен для заполнения';
      return false;
    }
    
    if (value < 0) {
      errors.experience = 'Стаж не может быть отрицательным';
      return false;
    }
    
    if (value > 50) {
      errors.experience = 'Стаж не может превышать 50 лет';
      return false;
    }
    
    if (!Number.isInteger(value)) {
      errors.experience = 'Стаж должен быть целым числом';
      return false;
    }
    
    delete errors.experience;
    return true;
  }

  /**
   * Validates the age field
   * Rules: Required, must be a number 18-100
   */
  function validateAge(): boolean {
    const value = Number(formData.age);
    
    if (formData.age === '' || isNaN(value)) {
      errors.age = 'Возраст обязателен для заполнения';
      return false;
    }
    
    if (value < 18) {
      errors.age = 'Возраст должен быть не менее 18 лет';
      return false;
    }
    
    if (value > 100) {
      errors.age = 'Возраст не может превышать 100 лет';
      return false;
    }
    
    if (!Number.isInteger(value)) {
      errors.age = 'Возраст должен быть целым числом';
      return false;
    }
    
    delete errors.age;
    return true;
  }

  /**
   * Validates the address field
   * Rules: Required, min 5 characters
   */
  function validateAddress(): boolean {
    const value = formData.address.trim();
    
    if (!value) {
      errors.address = 'Адрес обязателен для заполнения';
      return false;
    }
    
    if (value.length < 5) {
      errors.address = 'Адрес должен содержать минимум 5 символов';
      return false;
    }
    
    delete errors.address;
    return true;
  }

  /**
   * Validates all form fields
   * Returns true if all fields are valid
   */
  function validateAll(): boolean {
    const results = [
      validateFirstName(),
      validateLastName(),
      validateExperience(),
      validateAge(),
      validateAddress()
    ];
    
    return results.every(result => result === true);
  }

  /**
   * Validates a specific field by name
   * Used for real-time validation on blur/change
   */
  function validateField(fieldName: keyof EmployeeFormData): boolean {
    switch (fieldName) {
      case 'firstName':
        return validateFirstName();
      case 'lastName':
        return validateLastName();
      case 'experience':
        return validateExperience();
      case 'age':
        return validateAge();
      case 'address':
        return validateAddress();
      default:
        return true;
    }
  }

  // ===== FORM ACTIONS =====

  /**
   * Resets the form to initial empty state
   * Clears all data, errors, and edit mode
   */
  function resetForm(): void {
    // Reset form data to empty values
    Object.assign(formData, createEmptyFormData());
    
    // Clear all errors
    Object.keys(errors).forEach(key => {
      delete errors[key as keyof EmployeeFormErrors];
    });
    
    // Exit edit mode
    editingId.value = null;
    isSubmitting.value = false;
  }

  /**
   * Loads an existing employee into the form for editing
   * 
   * @param employee - The employee to edit
   */
  function loadEmployee(employee: Employee): void {
    // Clear previous errors
    Object.keys(errors).forEach(key => {
      delete errors[key as keyof EmployeeFormErrors];
    });
    
    // Set the editing ID
    editingId.value = employee.id;
    
    // Load the employee data into the form
    const data = employeeToFormData(employee);
    Object.assign(formData, data);
  }

  /**
   * Submits the form - either creates new or updates existing employee
   * 
   * @returns Promise<boolean> - true if submission successful
   */
  async function submitForm(): Promise<boolean> {
    // Validate all fields before submission
    if (!validateAll()) {
      return false;
    }
    
    isSubmitting.value = true;
    
    try {
      // Convert form data to employee object
      const employee = formDataToEmployee(formData, editingId.value || undefined);
      
      if (isEditMode.value) {
        // Update existing employee
        store.updateEmployee(employee);
      } else {
        // Add new employee
        store.addEmployee(employee);
      }
      
      // Reset form after successful submission
      resetForm();
      return true;
    } catch (error) {
      // Handle any errors from the store
      const message = error instanceof Error ? error.message : 'Произошла ошибка';
      store.setError(message);
      return false;
    } finally {
      isSubmitting.value = false;
    }
  }

  // ===== RETURN PUBLIC API =====
  
  return {
    // State
    formData,
    errors,
    editingId,
    isSubmitting,
    
    // Computed
    isEditMode,
    hasErrors,
    isValid,
    
    // Validation methods
    validateField,
    validateAll,
    
    // Actions
    resetForm,
    loadEmployee,
    submitForm
  };
}
