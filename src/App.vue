<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TodoPage from './pages/TodoPage.vue';
import ReturnBtn from './buttons/ReturnBtn.vue';
import { RouterView, RouterLink } from 'vue-router';
</script>

<template>
  <!-- <HelloWorld msg="Hello world!" /> -->
  <!-- TODO: Implementera Routing -->
  <!-- <TodoPage /> -->
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/other">Other</RouterLink>
  </nav>
  <nav>
    <ReturnBtn />
  </nav>
  <main>
    <RouterView />
  </main>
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
