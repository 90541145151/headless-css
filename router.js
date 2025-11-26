import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import ReviewDetail from "./pages/ReviewDetail.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Home },
    { path: "/review/:slug", component: ReviewDetail, props: true }
  ]
});
