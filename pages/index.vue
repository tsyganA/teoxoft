<!--
  Main Index Page
  
  This is the main page of the Employee Management application.
  It orchestrates the interaction between all components.
  
  MVC Architecture Overview:
  ===========================
  
  MODEL (Data Layer):
  - stores/employees.ts - Pinia store managing employee data
  - types/employee.ts - TypeScript interfaces defining data structures
  
  VIEW (Presentation Layer):
  - components/BaseModal.vue - Reusable modal dialog
  - components/EmployeeForm.vue - Form for adding/editing employees
  - components/EmployeeTable.vue - Table displaying employee list
  
  CONTROLLER (Logic Layer):
  - composables/useEmployeeForm.ts - Form validation and submission logic
  - composables/useModal.ts - Modal state management
  - This page (index.vue) - Coordinates between Model and View
  
  Data Flow:
  1. User interacts with View (clicks button, fills form)
  2. View emits event to Controller (this page)
  3. Controller processes input via composables
  4. Controller updates Model (Pinia store)
  5. Model notifies View of changes (reactivity)
  6. View updates to reflect new state
-->

<template>
  <div class="page-container">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <span class="title-icon">👥</span>
          Управление сотрудниками
        </h1>
        <p class="page-subtitle">
          Система учёта персонала организации
        </p>
      </div>
      
      <!-- Add Employee Button -->
      <button 
        class="btn-add"
        @click="openAddModal"
      >
        <span class="btn-icon">+</span>
        Добавить сотрудника
      </button>
    </header>

    <!-- Error Alert -->
    <Transition name="slide-fade">
      <div v-if="employeeStore.error" class="error-alert">
        <span class="alert-icon">⚠️</span>
        <span class="alert-message">{{ employeeStore.error }}</span>
        <button 
          class="alert-close"
          @click="employeeStore.clearError()"
        >
          ×
        </button>
      </div>
    </Transition>

    <!-- Main Content - Employee Table -->
    <main class="main-content">
      <EmployeeTable
        :employees="employeeStore.employees"
        @edit="openEditModal"
        @delete="handleDelete"
      />
    </main>

    <!-- Modal Dialog for Add/Edit -->
    <BaseModal
      :is-open="modal.isOpen.value"
      @close="closeModal"
    >
      <!-- Modal Header -->
      <template #header>
        {{ form.isEditMode.value ? 'Редактирование сотрудника' : 'Добавление сотрудника' }}
      </template>
      
      <!-- Modal Body - Form -->
      <EmployeeForm
        :form-data="form.formData"
        :errors="form.errors"
        :is-edit-mode="form.isEditMode.value"
        :is-submitting="form.isSubmitting.value"
        @submit="handleSubmit"
        @cancel="closeModal"
        @field-change="form.validateField"
      />
    </BaseModal>

  </div>
</template>

<script setup lang="ts">
/**
 * Page Script - Controller Logic
 * 
 * This script acts as the main CONTROLLER in the MVC pattern.
 * It coordinates between:
 * - The Model (useEmployeeStore)
 * - The Views (components)
 * - The business logic (composables)
 */

import { onMounted, onUnmounted } from 'vue';
import type { Employee } from '~/types/employee';
import { useEmployeeStore } from '~/stores/employees';
import { useEmployeeForm } from '~/composables/useEmployeeForm';
import { useModal } from '~/composables/useModal';

// ===== INITIALIZE DEPENDENCIES =====

/**
 * Get the employee store (Model)
 * Provides reactive access to employee data
 */
const employeeStore = useEmployeeStore();

/**
 * Get the form controller
 * Handles form state, validation, and submission
 */
const form = useEmployeeForm();

/**
 * Get the modal controller
 * Handles modal open/close state
 */
const modal = useModal();

// ===== CONTROLLER METHODS =====

/**
 * Opens the modal for adding a new employee
 * Resets the form to ensure clean state
 */
function openAddModal(): void {
  form.resetForm();
  modal.openModal();
}

/**
 * Opens the modal for editing an existing employee
 * Loads the employee data into the form
 * 
 * @param employee - The employee to edit
 */
function openEditModal(employee: Employee): void {
  form.loadEmployee(employee);
  modal.openModal();
}

/**
 * Closes the modal and resets the form
 */
function closeModal(): void {
  modal.closeModal();
  // Small delay to let animation complete before resetting
  setTimeout(() => {
    form.resetForm();
  }, 250);
}

/**
 * Handles form submission
 * Delegates to the form composable and closes modal on success
 */
async function handleSubmit(): Promise<void> {
  const success = await form.submitForm();
  
  if (success) {
    modal.closeModal();
  }
}

/**
 * Handles employee deletion
 * Called when delete is confirmed in the table component
 * 
 * @param id - ID of the employee to delete
 */
function handleDelete(id: string): void {
  try {
    employeeStore.deleteEmployee(id);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Ошибка удаления';
    employeeStore.setError(message);
  }
}

// ===== KEYBOARD EVENT HANDLING =====

/**
 * Handle keyboard events (Escape to close modal)
 */
function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && modal.isOpen.value) {
    closeModal();
  }
}

// Register keyboard event listener
onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
});

// Cleanup event listener
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
/**
 * Page-specific Styles
 */

.page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

/* ===== HEADER ===== */

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.header-content {
  flex: 1;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0;
}

.title-icon {
  font-size: 2.25rem;
}

.page-subtitle {
  color: #64748b;
  margin: 0.5rem 0 0;
  font-size: 1.1rem;
}

/* Add Button */
.btn-add {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.75rem;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
}

.btn-add:hover {
  background: linear-gradient(135deg, #059669, #047857);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
}

.btn-add:active {
  transform: translateY(0);
}

.btn-add .btn-icon {
  font-size: 1.5rem;
  font-weight: 300;
  line-height: 1;
}

/* ===== ERROR ALERT ===== */

.error-alert {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  color: #dc2626;
}

.alert-icon {
  font-size: 1.25rem;
}

.alert-message {
  flex: 1;
}

.alert-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #dc2626;
  line-height: 1;
  padding: 0.25rem;
  opacity: 0.7;
}

.alert-close:hover {
  opacity: 1;
}

/* ===== MAIN CONTENT ===== */

.main-content {
  flex: 1;
}

/* ===== TRANSITIONS ===== */

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

/* ===== RESPONSIVE ===== */

@media (max-width: 768px) {
  .page-container {
    padding: 1rem;
  }
  
  .page-header {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }
  
  .page-title {
    justify-content: center;
    font-size: 1.5rem;
  }
  
  .btn-add {
    justify-content: center;
  }
}
</style>
