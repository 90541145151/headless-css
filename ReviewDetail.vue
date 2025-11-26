<template>
  <div v-if="review">
    <img :src="review.cover_image" class="rounded mb-4" />

    <h1 class="text-3xl font-bold">{{ review.title }}</h1>
    <p class="text-yellow-600 font-bold mb-4">⭐ {{ review.rating }}/10</p>

    <div v-html="review.content" class="prose"></div>

    <router-link to="/" class="text-blue-600 mt-6 block">← Back</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { API } from "../config";
import { useRoute } from "vue-router";

const route = useRoute();
const review = ref(null);

onMounted(async () => {
  const res = await fetch(`${API}/reviews/${route.params.slug}`);
  review.value = await res.json();
});
</script>
