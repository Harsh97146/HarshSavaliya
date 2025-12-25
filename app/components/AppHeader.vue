<script setup lang="ts">
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm"
  >
    <div
      class="max-w-[1280px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between"
    >
      <div class="flex items-center gap-3">
        <div
          class="w-8 h-8 rounded bg-primary flex items-center justify-center text-white"
        >
          <span class="material-symbols-outlined text-[20px]">terminal</span>
        </div>
        <h2 class="text-lg font-bold tracking-tight">Harsh Savaliya</h2>
      </div>
      <nav class="hidden md:flex items-center gap-8">
        <a
          @click="scrollToSection('about')"
          class="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
          >About</a
        >
        <a
          @click="scrollToSection('skills')"
          class="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
          >Skills</a
        >
        <a
          @click="scrollToSection('experience')"
          class="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
          >Experience</a
        >
        <a
          @click="scrollToSection('contact')"
          class="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
          >Contact</a
        >
      </nav>
      <div class="hidden md:flex">
        <a
          href="/Harsh_Savaliya_Resume.pdf"
          download="Harsh_Savaliya_Resume.pdf"
          class="bg-primary hover:bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <span class="material-symbols-outlined text-[18px]">download</span>
          Download Resume
        </a>
      </div>
      <!-- Mobile Menu Icon -->
      <button class="md:hidden text-slate-900 dark:text-white p-2">
        <span class="material-symbols-outlined">menu</span>
      </button>
    </div>
  </header>
</template>
