<template>
  <input
    v-model="model"
    placeholder="Search reviews..."
    class="p-3 border rounded w-full mb-4"
  />
</template>

<script setup>
const model = defineModel();
</script>
