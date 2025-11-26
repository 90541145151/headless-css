<template>
  <router-link :to="`/review/${review.slug}`">
    <div class="bg-white p-4 shadow rounded hover:shadow-lg">
      <img :src="review.cover_image" class="rounded mb-3" />
      <h2 class="text-xl font-semibold">{{ review.title }}</h2>
      <p class="text-gray-600">{{ review.summary }}</p>
      <p class="font-bold text-yellow-600 mt-2">⭐ {{ review.rating }}/10</p>
    </div>
  </router-link>
</template>

<script setup>
defineProps(["review"]);
</script>
