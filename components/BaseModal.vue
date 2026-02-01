<!--
  BaseModal Component (View)
  
  A reusable modal dialog component with backdrop and animations.
  This is a presentation component - it only handles display logic.
  
  MVC Role: VIEW
  - Renders the modal overlay and content container
  - Handles visual transitions
  - Emits events for close actions
  - Receives content via slots
  
  Usage:
  ```vue
  <BaseModal :is-open="isModalOpen" @close="handleClose">
    <template #header>Modal Title</template>
    <template #default>Modal content here</template>
    <template #footer>Footer buttons</template>
  </BaseModal>
  ```
-->

<template>
  <!-- 
    Modal overlay - covers the entire screen
    Clicking the backdrop closes the modal
  -->
  <Teleport to="body">
    <Transition name="modal-fade">
      <div 
        v-if="isOpen" 
        class="modal-overlay"
        @click.self="handleBackdropClick"
        @keydown.escape="$emit('close')"
      >
        <!-- Modal container with animation -->
        <Transition name="modal-slide">
          <div 
            v-if="isOpen" 
            class="modal-container"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="titleId"
          >
            <!-- Modal Header -->
            <header class="modal-header">
              <h2 :id="titleId" class="modal-title">
                <slot name="header">Заголовок</slot>
              </h2>
              <button 
                type="button"
                class="modal-close-btn"
                @click="$emit('close')"
                aria-label="Закрыть"
              >
                ×
              </button>
            </header>

            <!-- Modal Body - main content area -->
            <div class="modal-body">
              <slot></slot>
            </div>

            <!-- Modal Footer - optional, for action buttons -->
            <footer v-if="$slots.footer" class="modal-footer">
              <slot name="footer"></slot>
            </footer>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
/**
 * Component setup using Composition API
 * Defines props, emits, and local state
 */

// Generate unique ID for accessibility
const titleId = `modal-title-${Math.random().toString(36).substr(2, 9)}`;

/**
 * Component props definition
 */
interface Props {
  /** Controls modal visibility */
  isOpen: boolean;
  /** Whether clicking backdrop should close modal */
  closeOnBackdrop?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  closeOnBackdrop: true
});

/**
 * Events emitted by this component
 */
const emit = defineEmits<{
  /** Emitted when modal should close */
  (e: 'close'): void;
}>();

/**
 * Handles click on the backdrop (dark overlay)
 * Closes modal if closeOnBackdrop prop is true
 */
function handleBackdropClick(): void {
  if (props.closeOnBackdrop) {
    emit('close');
  }
}
</script>

<style scoped>
/**
 * Modal Styles
 * 
 * Uses CSS variables for easy theming
 * Implements smooth transitions for open/close
 */

/* Overlay covers entire viewport */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}

/* Modal container - the white box */
.modal-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Header with title and close button */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;
}

.modal-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
}

/* Close button (×) */
.modal-close-btn {
  background: none;
  border: none;
  font-size: 1.75rem;
  cursor: pointer;
  color: #6b7280;
  line-height: 1;
  padding: 0.25rem;
  border-radius: 4px;
  transition: all 0.2s;
}

.modal-close-btn:hover {
  color: #1f2937;
  background: #e5e7eb;
}

/* Body - scrollable content area */
.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

/* Footer - for action buttons */
.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

/* ===== TRANSITIONS ===== */

/* Fade transition for overlay */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* Slide transition for modal container */
.modal-slide-enter-active,
.modal-slide-leave-active {
  transition: all 0.25s ease;
}

.modal-slide-enter-from {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

.modal-slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

/* ===== RESPONSIVE ===== */

@media (max-width: 640px) {
  .modal-overlay {
    padding: 0.5rem;
    align-items: flex-end;
  }
  
  .modal-container {
    max-height: 90vh;
    margin: 0;
    border-radius: 16px 16px 0 0;
    max-width: 100%;
  }
  
  .modal-header {
    padding: 1rem;
  }
  
  .modal-title {
    font-size: 1.1rem;
  }
  
  .modal-body {
    padding: 1rem;
  }
  
  .modal-footer {
    padding: 0.75rem 1rem;
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .modal-overlay {
    padding: 0;
  }
  
  .modal-container {
    max-height: 95vh;
    border-radius: 20px 20px 0 0;
  }
}
</style>
