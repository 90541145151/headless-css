<template>
  <div>
    <HeaderNav />
    <main class="container mx-auto p-4">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import HeaderNav from "./components/HeaderNav.vue";
</script>
