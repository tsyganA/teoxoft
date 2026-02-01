<!--
  EmployeeForm Component (View)
  
  Form component for creating and editing employee records.
  Handles user input and displays validation errors.
  
  MVC Role: VIEW
  - Renders input fields for employee data
  - Displays validation errors from the Controller
  - Emits events when form is submitted or cancelled
  - Receives data and errors via props
  
  Usage:
  ```vue
  <EmployeeForm 
    :form-data="formData"
    :errors="errors"
    :is-edit-mode="isEditMode"
    @submit="handleSubmit"
    @cancel="handleCancel"
    @field-change="validateField"
  />
  ```
-->

<template>
  <form @submit.prevent="handleSubmit" class="employee-form">
    <!-- First Name Field -->
    <div class="form-group">
      <label for="firstName" class="form-label">
        Имя <span class="required">*</span>
      </label>
      <input
        id="firstName"
        v-model="localFormData.firstName"
        type="text"
        class="form-input"
        :class="{ 'input-error': errors.firstName }"
        placeholder="Введите имя"
        @blur="$emit('field-change', 'firstName')"
      />
      <span v-if="errors.firstName" class="error-message">
        {{ errors.firstName }}
      </span>
    </div>

    <!-- Last Name Field -->
    <div class="form-group">
      <label for="lastName" class="form-label">
        Фамилия <span class="required">*</span>
      </label>
      <input
        id="lastName"
        v-model="localFormData.lastName"
        type="text"
        class="form-input"
        :class="{ 'input-error': errors.lastName }"
        placeholder="Введите фамилию"
        @blur="$emit('field-change', 'lastName')"
      />
      <span v-if="errors.lastName" class="error-message">
        {{ errors.lastName }}
      </span>
    </div>

    <!-- Experience and Age Fields - side by side -->
    <div class="form-row">
      <!-- Experience Field -->
      <div class="form-group">
        <label for="experience" class="form-label">
          Стаж (лет) <span class="required">*</span>
        </label>
        <input
          id="experience"
          v-model.number="localFormData.experience"
          type="number"
          min="0"
          max="50"
          class="form-input"
          :class="{ 'input-error': errors.experience }"
          placeholder="0"
          @blur="$emit('field-change', 'experience')"
        />
        <span v-if="errors.experience" class="error-message">
          {{ errors.experience }}
        </span>
      </div>

      <!-- Age Field -->
      <div class="form-group">
        <label for="age" class="form-label">
          Возраст <span class="required">*</span>
        </label>
        <input
          id="age"
          v-model.number="localFormData.age"
          type="number"
          min="18"
          max="100"
          class="form-input"
          :class="{ 'input-error': errors.age }"
          placeholder="18"
          @blur="$emit('field-change', 'age')"
        />
        <span v-if="errors.age" class="error-message">
          {{ errors.age }}
        </span>
      </div>
    </div>

    <!-- Address Field -->
    <div class="form-group">
      <label for="address" class="form-label">
        Адрес <span class="required">*</span>
      </label>
      <textarea
        id="address"
        v-model="localFormData.address"
        class="form-input form-textarea"
        :class="{ 'input-error': errors.address }"
        placeholder="Введите адрес проживания"
        rows="3"
        @blur="$emit('field-change', 'address')"
      ></textarea>
      <span v-if="errors.address" class="error-message">
        {{ errors.address }}
      </span>
    </div>

    <!-- Form Actions -->
    <div class="form-actions">
      <button 
        type="button" 
        class="btn btn-secondary"
        @click="$emit('cancel')"
      >
        Отмена
      </button>
      <button 
        type="submit" 
        class="btn btn-primary"
        :disabled="isSubmitting"
      >
        <span v-if="isSubmitting" class="spinner"></span>
        {{ isEditMode ? 'Сохранить' : 'Добавить' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
/**
 * Component script section
 * Uses Composition API with TypeScript
 */

import { reactive, watch } from 'vue';
import type { EmployeeFormData, EmployeeFormErrors } from '~/types/employee';

/**
 * Props interface - defines expected input from parent
 */
interface Props {
  /** Current form data */
  formData: EmployeeFormData;
  /** Validation errors object */
  errors: EmployeeFormErrors;
  /** Whether form is in edit mode */
  isEditMode: boolean;
  /** Whether form is currently submitting */
  isSubmitting?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isSubmitting: false
});

/**
 * Events emitted by this component
 */
const emit = defineEmits<{
  /** Emitted when form is submitted */
  (e: 'submit'): void;
  /** Emitted when cancel button is clicked */
  (e: 'cancel'): void;
  /** Emitted when a field value changes (for validation) */
  (e: 'field-change', field: keyof EmployeeFormData): void;
}>();

/**
 * Local copy of form data for v-model binding
 * We use a local reactive copy to enable two-way binding
 * while keeping the parent as the source of truth
 */
const localFormData = reactive<EmployeeFormData>({
  firstName: '',
  lastName: '',
  experience: '',
  age: '',
  address: ''
});

/**
 * Watch for changes in props.formData and sync to local
 * This ensures form updates when parent changes data
 * (e.g., when editing a different employee)
 */
watch(
  () => props.formData,
  (newData) => {
    localFormData.firstName = newData.firstName;
    localFormData.lastName = newData.lastName;
    localFormData.experience = newData.experience;
    localFormData.age = newData.age;
    localFormData.address = newData.address;
  },
  { immediate: true, deep: true }
);

/**
 * Watch local changes and sync back to parent
 * This creates a two-way sync between local and parent data
 */
watch(
  localFormData,
  (newData) => {
    props.formData.firstName = newData.firstName;
    props.formData.lastName = newData.lastName;
    props.formData.experience = newData.experience;
    props.formData.age = newData.age;
    props.formData.address = newData.address;
  },
  { deep: true }
);

/**
 * Handles form submission
 * Emits submit event for parent to handle
 */
function handleSubmit(): void {
  emit('submit');
}
</script>

<style scoped>
/**
 * Form Styles
 * 
 * Clean, modern form design with clear error states
 */

.employee-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

/* Form group - label + input + error container */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

/* Side-by-side fields */
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

/* Label styling */
.form-label {
  font-weight: 500;
  color: #374151;
  font-size: 0.9rem;
}

.required {
  color: #ef4444;
}

/* Input styling */
.form-input {
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input::placeholder {
  color: #9ca3af;
}

/* Textarea specific styling */
.form-textarea {
  resize: vertical;
  min-height: 80px;
}

/* Error state */
.input-error {
  border-color: #ef4444;
  background-color: #fef2f2;
}

.input-error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* Error message */
.error-message {
  color: #ef4444;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

/* Form actions - buttons container */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

/* Button base styles */
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: none;
}

/* Primary button (submit) */
.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Secondary button (cancel) */
.btn-secondary {
  background: white;
  color: #6b7280;
  border: 2px solid #e5e7eb;
}

.btn-secondary:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
}

/* Loading spinner */
.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .employee-form {
    gap: 1rem;
  }
  
  .form-label {
    font-size: 0.85rem;
  }
  
  .form-input {
    padding: 0.875rem 1rem;
    font-size: 16px; /* Prevents zoom on iOS */
  }
  
  .form-textarea {
    min-height: 70px;
  }
}

@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .form-actions {
    flex-direction: column-reverse;
    gap: 0.5rem;
    padding-top: 0.75rem;
    margin-top: 0.25rem;
  }
  
  .btn {
    width: 100%;
    padding: 0.875rem 1rem;
  }
}
</style>
