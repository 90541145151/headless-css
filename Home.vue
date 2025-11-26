<template>
  <div>
    <SearchBar v-model="query" />

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ReviewCard v-for="r in results" :key="r.id" :review="r" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { API } from "../config";
import Fuse from "fuse.js";

import SearchBar from "../components/SearchBar.vue";
import ReviewCard from "../components/ReviewCard.vue";

const reviews = ref([]);
const query = ref("");

let fuse;

onMounted(async () => {
  const res = await fetch(`${API}/reviews`);
  const data = await res.json();
  reviews.value = data;

  fuse = new Fuse(data, {
    keys: ["title", "summary"],
    threshold: 0.3
  });
});

const results = computed(() => {
  if (!query.value) return reviews.value;
  return fuse.search(query.value).map(r => r.item);
});
</script>
