<script setup lang="ts">
import AppHeader from "~/components/AppHeader.vue";
import AppFooter from "~/components/AppFooter.vue";

// Set dark mode class on html tag
useHead({
  htmlAttrs: {
    class: "dark",
  },
});
</script>

<template>
  <div
    class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden transition-colors duration-200"
  >
    <AppHeader />
    <NuxtPage />
    <AppFooter />
  </div>
</template>
