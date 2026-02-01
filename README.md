# Employee Management System

> Test assignment for TurnIntoLocal.com - Junior Frontend Developer position

A modern web application for managing employee records, built with Vue 3 and Nuxt 3 following the MVC (Model-View-Controller) architectural pattern.

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?logo=vue.js)
![Nuxt](https://img.shields.io/badge/Nuxt-3.x-00DC82?logo=nuxt.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Pinia](https://img.shields.io/badge/Pinia-2.x-yellow)

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete employee records
- **Form Validation**: Real-time validation with Russian language error messages
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Type Safety**: Full TypeScript support throughout the application
- **MVC Architecture**: Clear separation of concerns

## Employee Fields

Each employee record contains:
- First Name (Имя)
- Last Name (Фамилия)  
- Experience in years (Стаж)
- Age (Возраст)
- Address (Адрес)

---

## Installation & Setup

### Prerequisites

Make sure you have the following installed:
- **Node.js** version 18.x or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**

### Step 1: Clone or Download

```bash
# If using git
git clone <repository-url>
cd employee-management

# Or simply download and extract the project folder
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Run Development Server

```bash
# Using npm
npm run dev

# Or using yarn
yarn dev
```

The application will be available at: **http://localhost:3000**

### Step 4: Build for Production (Optional)

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
employee-management/
├── app.vue                    # Root application component
├── nuxt.config.ts             # Nuxt configuration
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
│
├── components/                # VIEW layer (Presentation)
│   ├── BaseModal.vue          # Reusable modal dialog component
│   ├── EmployeeForm.vue       # Form for add/edit operations
│   └── EmployeeTable.vue      # Table displaying employee list
│
├── composables/               # CONTROLLER layer (Business Logic)
│   ├── useEmployeeForm.ts     # Form state & validation logic
│   └── useModal.ts            # Modal visibility management
│
├── pages/                     # Application pages (routes)
│   └── index.vue              # Main page - coordinates MVC
│
├── stores/                    # MODEL layer (Data Management)
│   └── employees.ts           # Pinia store for employee data
│
└── types/                     # TypeScript type definitions
    └── employee.ts            # Employee interfaces & utilities
```

---

## MVC Architecture

This project implements the **Model-View-Controller** pattern adapted for Vue.js:

### Model (stores/ & types/)
The data layer responsible for:
- Storing employee data (Pinia store)
- Defining data structures (TypeScript interfaces)
- Providing CRUD operations
- Managing application state

**Files:**
- `stores/employees.ts` - Pinia store with state, getters, and actions
- `types/employee.ts` - TypeScript interfaces and helper functions

### View (components/)
The presentation layer responsible for:
- Rendering user interface
- Displaying data to users
- Capturing user input
- Emitting events for user actions

**Files:**
- `components/BaseModal.vue` - Reusable modal wrapper
- `components/EmployeeForm.vue` - Input form component
- `components/EmployeeTable.vue` - Data table component

### Controller (composables/ & pages/)
The logic layer responsible for:
- Handling user interactions
- Validating input data
- Coordinating between Model and View
- Managing UI state (modals, forms)

**Files:**
- `composables/useEmployeeForm.ts` - Form validation & submission
- `composables/useModal.ts` - Modal state management
- `pages/index.vue` - Main controller coordinating everything

---

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        USER ACTION                           │
│                    (click, type, submit)                     │
└─────────────────────────────┬───────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      VIEW (Components)                       │
│  EmployeeTable.vue, EmployeeForm.vue, BaseModal.vue          │
│                                                              │
│  • Captures user input                                       │
│  • Emits events (@edit, @delete, @submit)                    │
└─────────────────────────────┬───────────────────────────────┘
                              │ emit events
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   CONTROLLER (Composables)                   │
│  useEmployeeForm.ts, useModal.ts, index.vue                  │
│                                                              │
│  • Validates data                                            │
│  • Processes business logic                                  │
│  • Calls store methods                                       │
└─────────────────────────────┬───────────────────────────────┘
                              │ call actions
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      MODEL (Store)                           │
│  employees.ts (Pinia Store)                                  │
│                                                              │
│  • Updates state                                             │
│  • Persists data                                             │
│  • Triggers reactivity                                       │
└─────────────────────────────┬───────────────────────────────┘
                              │ reactive update
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      VIEW (Updates)                          │
│                                                              │
│  • Re-renders with new data                                  │
│  • Shows updated table/form                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| **Vue 3** | Frontend framework with Composition API |
| **Nuxt 3** | Meta-framework for Vue (SSR, routing, etc.) |
| **Pinia** | State management (official Vue store) |
| **TypeScript** | Type safety and better DX |
| **CSS3** | Styling with modern features (flexbox, grid) |

---

## Key Features Explained

### 1. Reactive State Management
The Pinia store provides reactive state that automatically updates all components when data changes.

### 2. Form Validation
- Real-time validation on blur
- Full form validation on submit
- Russian language error messages
- Support for both creation and editing

### 3. Modular Architecture
- Each component has a single responsibility
- Composables encapsulate reusable logic
- Easy to test and maintain

### 4. Type Safety
- All data structures are typed
- Compile-time error checking
- Better IDE support and autocomplete

### 5. Responsive Design
- Mobile-first approach
- Table converts to card layout on small screens
- Touch-friendly buttons and inputs

---

## Usage Guide

### Adding an Employee
1. Click the "Добавить сотрудника" button
2. Fill in all required fields in the modal form
3. Click "Добавить" to save

### Editing an Employee
1. Find the employee in the table
2. Click the "Изменить" button
3. Modify the fields in the form
4. Click "Сохранить" to update

### Deleting an Employee
1. Find the employee in the table
2. Click the "Удалить" button
3. Confirm the deletion in the popup

---

## Code Comments

All source files contain detailed comments explaining:
- Component/function purpose
- MVC role of each file
- Parameter descriptions
- Business logic explanations

---

## Author

Created as a test assignment for the Junior Frontend Developer position at TurnIntoLocal.com

## License

This project is provided for evaluation purposes only.
