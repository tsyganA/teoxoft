/**
 * Modal Management Composable (Controller)
 * 
 * This composable provides reusable modal window functionality.
 * Controls the visibility and behavior of modal dialogs.
 * 
 * MVC Role: CONTROLLER
 * - Manages UI state for modal windows
 * - Provides methods to open/close modals
 * - Can be used across multiple components
 * 
 * Usage:
 * ```
 * const { isOpen, openModal, closeModal, toggleModal } = useModal();
 * ```
 */

import { ref, watch } from 'vue';

/**
 * Creates a modal controller instance
 * Each call creates an independent modal state
 * 
 * @param initialState - Whether modal starts open (default: false)
 */
export function useModal(initialState: boolean = false) {
  /**
   * Reactive state for modal visibility
   */
  const isOpen = ref(initialState);

  /**
   * Callback to execute when modal closes
   * Can be set by the consumer
   */
  const onCloseCallback = ref<(() => void) | null>(null);

  /**
   * Opens the modal
   */
  function openModal(): void {
    isOpen.value = true;
  }

  /**
   * Closes the modal and executes callback if set
   */
  function closeModal(): void {
    isOpen.value = false;
    
    // Execute close callback if defined
    if (onCloseCallback.value) {
      onCloseCallback.value();
    }
  }

  /**
   * Toggles the modal visibility
   */
  function toggleModal(): void {
    if (isOpen.value) {
      closeModal();
    } else {
      openModal();
    }
  }

  /**
   * Sets a callback to be executed when modal closes
   * 
   * @param callback - Function to call on close
   */
  function setOnClose(callback: () => void): void {
    onCloseCallback.value = callback;
  }

  /**
   * Handle escape key to close modal
   * This should be called in onMounted of the component
   */
  function handleEscapeKey(event: KeyboardEvent): void {
    if (event.key === 'Escape' && isOpen.value) {
      closeModal();
    }
  }

  // Return public API
  return {
    isOpen,
    openModal,
    closeModal,
    toggleModal,
    setOnClose,
    handleEscapeKey
  };
}

/**
 * Type for the modal composable return value
 * Useful for typing props that receive modal instances
 */
export type ModalController = ReturnType<typeof useModal>;
