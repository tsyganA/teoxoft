<!--
  App Root Component
  
  This is the root component of the Nuxt application.
  It serves as the entry point and wraps the entire app.
  
  The <NuxtPage /> component renders the current page
  based on the route (file-based routing in Nuxt).
-->

<template>
  <div id="app">
    <NuxtPage />
  </div>
</template>

<style>
/**
 * Global CSS Reset and Base Styles
 * 
 * These styles apply to the entire application
 */

/* CSS Reset */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* Base document styles */
html {
  font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  color: #1f2937;
}

#app {
  min-height: 100vh;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Focus styles for accessibility */
:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Remove default button styles */
button {
  font-family: inherit;
}

/* Link styles */
a {
  color: #3b82f6;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
