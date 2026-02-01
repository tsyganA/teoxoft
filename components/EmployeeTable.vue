<!--
  EmployeeTable Component (View)
  
  Displays a table of employees with edit and delete actions.
  This is a presentation component focused on displaying data.
  
  MVC Role: VIEW
  - Renders employee data in a tabular format
  - Provides action buttons for each row
  - Emits events for edit/delete operations
  - Handles empty state display
  
  Usage:
  ```vue
  <EmployeeTable 
    :employees="employeeList"
    @edit="handleEdit"
    @delete="handleDelete"
  />
  ```
-->

<template>
  <div class="table-container">
    <!-- Empty State -->
    <div v-if="employees.length === 0" class="empty-state">
      <div class="empty-icon">👥</div>
      <h3 class="empty-title">Список сотрудников пуст</h3>
      <p class="empty-text">
        Добавьте первого сотрудника, нажав кнопку "Добавить сотрудника"
      </p>
    </div>

    <!-- Table with data -->
    <table v-else class="employee-table">
      <!-- Table Header -->
      <thead>
        <tr>
          <th class="col-name">Имя</th>
          <th class="col-name">Фамилия</th>
          <th class="col-number">Стаж</th>
          <th class="col-number">Возраст</th>
          <th class="col-address">Адрес</th>
          <th class="col-actions">Действия</th>
        </tr>
      </thead>
      
      <!-- Table Body -->
      <tbody>
        <tr 
          v-for="employee in employees" 
          :key="employee.id"
          class="employee-row"
        >
          <!-- First Name -->
          <td class="col-name" data-label="Имя">
            {{ employee.firstName }}
          </td>
          
          <!-- Last Name -->
          <td class="col-name" data-label="Фамилия">
            {{ employee.lastName }}
          </td>
          
          <!-- Experience with badge -->
          <td class="col-number" data-label="Стаж">
            <span class="experience-badge">
              {{ employee.experience }} {{ pluralizeYears(employee.experience) }}
            </span>
          </td>
          
          <!-- Age -->
          <td class="col-number" data-label="Возраст">
            {{ employee.age }} {{ pluralizeYears(employee.age) }}
          </td>
          
          <!-- Address (truncated) -->
          <td class="col-address" data-label="Адрес">
            <span class="address-text" :title="employee.address">
              {{ employee.address }}
            </span>
          </td>
          
          <!-- Action Buttons -->
          <td class="col-actions" data-label="Действия">
            <div class="action-buttons">
              <button 
                class="btn-action btn-edit"
                @click="$emit('edit', employee)"
                title="Редактировать"
              >
                <span class="btn-icon">✏️</span>
                <span class="btn-text">Изменить</span>
              </button>
              <button 
                class="btn-action btn-delete"
                @click="confirmDelete(employee)"
                title="Удалить"
              >
                <span class="btn-icon">🗑️</span>
                <span class="btn-text">Удалить</span>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Table Footer with Statistics -->
    <div v-if="employees.length > 0" class="table-footer">
      <div class="stats">
        <span class="stat-item">
          <strong>Всего:</strong> {{ employees.length }} 
          {{ pluralizeEmployees(employees.length) }}
        </span>
        <span class="stat-divider">|</span>
        <span class="stat-item">
          <strong>Средний стаж:</strong> {{ averageExperience }} лет
        </span>
        <span class="stat-divider">|</span>
        <span class="stat-item">
          <strong>Средний возраст:</strong> {{ averageAge }} лет
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Component script with Composition API
 */

import { computed } from 'vue';
import type { Employee } from '~/types/employee';

/**
 * Props definition
 */
interface Props {
  /** Array of employees to display */
  employees: Employee[];
}

const props = defineProps<Props>();

/**
 * Events emitted by this component
 */
const emit = defineEmits<{
  /** Emitted when edit button is clicked */
  (e: 'edit', employee: Employee): void;
  /** Emitted when delete is confirmed */
  (e: 'delete', id: string): void;
}>();

/**
 * Computed: Average experience across all employees
 */
const averageExperience = computed((): number => {
  if (props.employees.length === 0) return 0;
  const total = props.employees.reduce((sum, emp) => sum + emp.experience, 0);
  return Math.round(total / props.employees.length * 10) / 10;
});

/**
 * Computed: Average age across all employees
 */
const averageAge = computed((): number => {
  if (props.employees.length === 0) return 0;
  const total = props.employees.reduce((sum, emp) => sum + emp.age, 0);
  return Math.round(total / props.employees.length * 10) / 10;
});

/**
 * Pluralizes the word "год" (year) based on the number
 * Russian language has complex pluralization rules
 * 
 * @param n - Number to pluralize for
 * @returns Correct form of "год/года/лет"
 */
function pluralizeYears(n: number): string {
  const lastTwo = n % 100;
  const lastOne = n % 10;
  
  if (lastTwo >= 11 && lastTwo <= 14) {
    return 'лет';
  }
  
  if (lastOne === 1) {
    return 'год';
  }
  
  if (lastOne >= 2 && lastOne <= 4) {
    return 'года';
  }
  
  return 'лет';
}

/**
 * Pluralizes "сотрудник" (employee)
 * 
 * @param n - Number of employees
 * @returns Correct form of the word
 */
function pluralizeEmployees(n: number): string {
  const lastTwo = n % 100;
  const lastOne = n % 10;
  
  if (lastTwo >= 11 && lastTwo <= 14) {
    return 'сотрудников';
  }
  
  if (lastOne === 1) {
    return 'сотрудник';
  }
  
  if (lastOne >= 2 && lastOne <= 4) {
    return 'сотрудника';
  }
  
  return 'сотрудников';
}

/**
 * Shows confirmation dialog before deleting
 * 
 * @param employee - Employee to delete
 */
function confirmDelete(employee: Employee): void {
  const fullName = `${employee.firstName} ${employee.lastName}`;
  
  if (confirm(`Вы уверены, что хотите удалить сотрудника "${fullName}"?`)) {
    emit('delete', employee.id);
  }
}
</script>

<style scoped>
/**
 * Table Styles
 * 
 * Modern table design with hover effects and responsive layout
 */

.table-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #374151;
  margin: 0 0 0.5rem;
}

.empty-text {
  margin: 0;
  font-size: 0.95rem;
}

/* Table styles */
.employee-table {
  width: 100%;
  border-collapse: collapse;
}

/* Table header */
thead {
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
}

th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #475569;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 2px solid #e2e8f0;
}

/* Table body */
td {
  padding: 1rem;
  border-bottom: 1px solid #f1f5f9;
  color: #374151;
  vertical-align: middle;
}

/* Row hover effect */
.employee-row {
  transition: background-color 0.2s;
}

.employee-row:hover {
  background-color: #f8fafc;
}

/* Column widths */
.col-name {
  width: 15%;
  min-width: 100px;
}

.col-number {
  width: 10%;
  min-width: 80px;
  text-align: center;
}

th.col-number {
  text-align: center;
}

.col-address {
  width: 30%;
  min-width: 150px;
}

.col-actions {
  width: 20%;
  min-width: 180px;
  text-align: center;
}

th.col-actions {
  text-align: center;
}

/* Experience badge */
.experience-badge {
  display: inline-block;
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  color: #1e40af;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 500;
}

/* Address truncation */
.address-text {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-width: 250px;
}

/* Action buttons container */
.action-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

/* Action button base styles */
.btn-action {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 0.75rem;
  border: none;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-icon {
  font-size: 0.9rem;
}

/* Edit button */
.btn-edit {
  background: #f0f9ff;
  color: #0369a1;
}

.btn-edit:hover {
  background: #e0f2fe;
  transform: translateY(-1px);
}

/* Delete button */
.btn-delete {
  background: #fef2f2;
  color: #dc2626;
}

.btn-delete:hover {
  background: #fee2e2;
  transform: translateY(-1px);
}

/* Table footer with stats */
.table-footer {
  background: #f8fafc;
  padding: 1rem 1.5rem;
  border-top: 1px solid #e2e8f0;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.9rem;
  color: #64748b;
}

.stat-divider {
  color: #cbd5e1;
}

/* ===== RESPONSIVE DESIGN ===== */

@media (max-width: 768px) {
  /* Convert table to card layout on mobile */
  .employee-table,
  .employee-table tbody,
  .employee-table tr,
  .employee-table td {
    display: block;
  }
  
  /* Hide table header - force hide */
  .employee-table thead {
    display: none !important;
    visibility: hidden;
    height: 0;
    overflow: hidden;
  }
  
  /* Style each row as a card - full width */
  .employee-row {
    margin: 0;
    padding: 0.75rem 1rem;
    border: none;
    border-bottom: 1px solid #e2e8f0;
    border-radius: 0;
    background: white;
    box-shadow: none;
  }
  
  .employee-row:first-child {
    margin-top: 0;
  }
  
  .employee-row:last-child {
    border-bottom: none;
  }
  
  /* Style cells as rows with label above value */
  td {
    padding: 0.375rem 0 !important;
    border: none !important;
    display: block !important;
    border-bottom: 1px solid #f1f5f9 !important;
    text-align: left !important;
  }
  
  td:last-child {
    border-bottom: none !important;
  }
  
  /* Add labels before cell content - on separate line */
  td::before {
    content: attr(data-label);
    display: block !important;
    font-weight: 600;
    color: #94a3b8;
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.125rem;
  }
  
  /* Cell values styling */
  .col-name,
  .col-number,
  .col-address {
    font-weight: 500;
    color: #1e293b;
    font-size: 0.9rem;
  }
  
  /* Experience badge on mobile */
  .experience-badge {
    font-size: 0.8rem;
    padding: 0.15rem 0.5rem;
  }
  
  /* Actions column */
  .col-actions {
    display: flex !important;
    flex-direction: row !important;
    justify-content: stretch;
    padding: 0.5rem 0 0.25rem !important;
    margin-top: 0.25rem;
    border-bottom: none !important;
    border-top: 1px solid #e2e8f0 !important;
  }
  
  .col-actions::before {
    display: none !important;
    content: none !important;
  }
  
  .action-buttons {
    width: 100%;
    gap: 0.5rem;
  }
  
  .btn-action {
    flex: 1;
    justify-content: center;
    padding: 0.5rem 0.75rem;
    font-size: 0.85rem;
  }
  
  /* Address on mobile */
  .address-text {
    text-align: left;
    max-width: none;
    -webkit-line-clamp: none;
    word-break: break-word;
    display: block;
  }
  
  /* Stats on mobile */
  .table-footer {
    padding: 1rem;
  }
  
  .stats {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.375rem;
  }
  
  .stat-divider {
    display: none;
  }
  
  .stat-item {
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .employee-row {
    margin: 0.5rem;
    padding: 0.875rem;
  }
  
  td::before {
    min-width: 70px;
    font-size: 0.8rem;
  }
  
  .btn-text {
    display: none;
  }
  
  .btn-action {
    padding: 0.75rem;
  }
  
  .btn-icon {
    font-size: 1.25rem;
  }
  
  .action-buttons {
    gap: 0.5rem;
  }
}
</style>
