<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TodoPage from './pages/TodoPage.vue';
</script>

<template>
  <!-- <HelloWorld msg="Hello world!" /> -->
   <!-- TODO: Implementera Routing -->
  <TodoPage />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
