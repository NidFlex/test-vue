<template>
  <div class="app">
    <AccountManagement />
  </div>
</template>

<script setup lang="ts">
import AccountManagement from './components/AccountManagement.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
  Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.5;
  color: #333;
  background-color: #f5f7fa;
}

.app {
  min-height: 100vh;
  padding: 20px;
}
</style>