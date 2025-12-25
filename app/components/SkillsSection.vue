<script setup lang="ts">
import { ref, computed } from "vue";

type Category = "all" | "frontend" | "backend" | "database";

const activeTab = ref<Category>("all");

const tabs = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
] as const;

interface Skill {
  name: string;
  category: Category | "frontend" | "backend" | "database"; // Allow string literal types matching categories
  icon: string;
  iconColorClass: string; // e.g., 'text-green-500'
  iconBgClass: string; // e.g., 'bg-green-500/10'
  description: string;
  proficiency?: number; // Only for featured skills
  tag?: string; // e.g., 'Advanced'
  isFeatured?: boolean;
}

const skills: Skill[] = [
  // Featured Skills
  {
    name: "Vue.js",
    category: "frontend",
    icon: "view_quilt",
    iconColorClass: "text-green-500",
    iconBgClass: "bg-green-500/10",
    description:
      "Expertise in Vue 3, Composition API, and Pinia for state management. Building reactive and component-based UIs.",
    proficiency: 95,
    tag: "Advanced",
    isFeatured: true,
  },
  {
    name: "Node.js",
    category: "backend",
    icon: "settings_ethernet",
    iconColorClass: "text-green-600",
    iconBgClass: "bg-green-600/10",
    description:
      "Scalable server-side architecture using Express and NestJS. RESTful APIs and microservices development.",
    proficiency: 90,
    tag: "Advanced",
    isFeatured: true,
  },
  {
    name: "JavaScript",
    category: "frontend",
    icon: "javascript",
    iconColorClass: "text-yellow-500",
    iconBgClass: "bg-yellow-500/10",
    description:
      "Deep understanding of ES6+, asynchronous programming, closures, and the event loop.",
    proficiency: 98,
    tag: "Expert",
    isFeatured: true,
  },
  // Other Technologies
  {
    name: "Nuxt.js",
    category: "frontend",
    icon: "layers_clear",
    iconColorClass: "text-green-400",
    iconBgClass: "bg-green-400/10",
    description: "SSR & Static Generation",
  },
  {
    name: "Express.js",
    category: "backend",
    icon: "http",
    iconColorClass: "text-gray-400",
    iconBgClass: "bg-gray-400/10",
    description: "Minimalist Web Framework",
  },
  {
    name: "AdonisJS",
    category: "backend",
    icon: "api",
    iconColorClass: "text-purple-400",
    iconBgClass: "bg-purple-400/10",
    description: "Node.js Framework",
  },
  {
    name: "Socket.io",
    category: "backend",
    icon: "bolt",
    iconColorClass: "text-slate-200",
    iconBgClass: "bg-slate-700",
    description: "Real-time Communication",
  },
  {
    name: "PostgreSQL",
    category: "database",
    icon: "database",
    iconColorClass: "text-blue-400",
    iconBgClass: "bg-blue-400/10",
    description: "Relational Database",
  },
  {
    name: "MongoDB",
    category: "database",
    icon: "folder_zip",
    iconColorClass: "text-green-500",
    iconBgClass: "bg-green-500/10",
    description: "NoSQL Database",
  },
  {
    name: "MySQL",
    category: "database",
    icon: "table_view",
    iconColorClass: "text-blue-500",
    iconBgClass: "bg-blue-500/10",
    description: "Relational Database",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: "style",
    iconColorClass: "text-cyan-400",
    iconBgClass: "bg-cyan-400/10",
    description: "Utility-first CSS",
  },
];

const featuredSkills = computed(() => {
  return skills.filter(
    (skill) =>
      skill.isFeatured &&
      (activeTab.value === "all" || skill.category === activeTab.value)
  );
});

const otherSkills = computed(() => {
  return skills.filter(
    (skill) =>
      !skill.isFeatured &&
      (activeTab.value === "all" || skill.category === activeTab.value)
  );
});

// Mapping for large icons in featured cards based on original design
const getLargeIcon = (name: string) => {
  switch (name) {
    case "Vue.js":
      return "layers";
    case "Node.js":
      return "dns";
    case "JavaScript":
      return "code";
    default:
      return "code";
  }
};
</script>

<template>
  <section
    id="skills"
    class="flex flex-col items-center w-full bg-background-light dark:bg-background-dark py-12"
  >
    <div class="w-full max-w-7xl px-4 md:px-10 flex flex-col gap-10">
      <!-- Section Header -->
      <div
        class="flex flex-col items-center text-center gap-3 animate-fade-in-up"
      >
        <h1
          class="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          Technical <span class="text-primary">Proficiency</span>
        </h1>
        <p
          class="text-slate-500 dark:text-text-secondary text-lg max-w-2xl font-normal font-body"
        >
          Specializing in the Vue.js Ecosystem and Node.js Backend Architecture.
          Building scalable, high-performance web applications.
        </p>
      </div>

      <!-- Tabs/Filter -->
      <div
        class="flex justify-center w-full border-b border-gray-200 dark:border-[#3b4754]"
      >
        <div class="flex gap-8 overflow-x-auto">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            class="group flex flex-col items-center justify-center border-b-[3px] pb-3 px-2 transition-all cursor-pointer"
            :class="[
              activeTab === tab.id
                ? 'border-primary'
                : 'border-transparent hover:border-gray-400 dark:hover:border-gray-600',
            ]"
          >
            <span
              class="font-medium text-sm tracking-wide transition-colors"
              :class="[
                activeTab === tab.id
                  ? 'text-primary font-bold'
                  : 'text-slate-500 dark:text-text-secondary group-hover:text-slate-800 dark:group-hover:text-white',
              ]"
            >
              {{ tab.label }}
            </span>
          </button>
        </div>
      </div>

      <!-- Top Skills (Featured) -->
      <div
        v-if="featuredSkills.length > 0"
        class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up"
      >
        <div
          v-for="skill in featuredSkills"
          :key="skill.name"
          class="group relative overflow-hidden rounded-xl bg-white dark:bg-card-dark border border-gray-200 dark:border-[#283039] p-6 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(19,127,236,0.15)] transition-all duration-300 transform hover:-translate-y-1"
        >
          <div
            class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"
          >
            <span class="material-symbols-outlined text-6xl text-primary">{{
              getLargeIcon(skill.name)
            }}</span>
          </div>
          <div class="flex items-center gap-4 mb-4">
            <div
              class="size-12 rounded-lg flex items-center justify-center"
              :class="[skill.iconBgClass, skill.iconColorClass]"
            >
              <span class="material-symbols-outlined text-3xl">{{
                skill.icon
              }}</span>
            </div>
            <div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white">
                {{ skill.name }}
              </h3>
              <span
                class="text-xs font-bold uppercase tracking-wider text-primary"
                >{{ skill.tag }}</span
              >
            </div>
          </div>
          <p
            class="text-slate-500 dark:text-text-secondary text-sm font-body mb-6"
          >
            {{ skill.description }}
          </p>
          <div
            class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1"
          >
            <div
              class="h-1.5 rounded-full"
              :class="[
                skill.name === 'JavaScript'
                  ? 'bg-yellow-500'
                  : skill.name === 'Vue.js'
                  ? 'bg-green-500'
                  : 'bg-green-600',
              ]"
              :style="`width: ${skill.proficiency}%`"
            ></div>
          </div>
          <div class="flex justify-between text-xs text-slate-400 font-medium">
            <span>Proficiency</span>
            <span>{{ skill.proficiency }}%</span>
          </div>
        </div>
      </div>

      <!-- Detailed Skills Grid Section -->
      <div v-if="otherSkills.length > 0" class="mt-8 animate-fade-in-up">
        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Other Technologies
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="skill in otherSkills"
            :key="skill.name"
            class="bg-white dark:bg-card-dark p-4 rounded-lg border border-gray-200 dark:border-[#283039] flex items-center gap-3 hover:border-primary/30 transition-colors"
          >
            <div
              class="p-2 rounded-md"
              :class="[skill.iconBgClass, skill.iconColorClass]"
            >
              <span class="material-symbols-outlined">{{ skill.icon }}</span>
            </div>
            <div>
              <p class="font-bold text-sm text-slate-900 dark:text-white">
                {{ skill.name }}
              </p>
              <p class="text-xs text-slate-500 dark:text-text-secondary">
                {{ skill.description }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="featuredSkills.length === 0 && otherSkills.length === 0"
        class="flex flex-col items-center justify-center py-12 text-center animate-fade-in-up"
      >
        <div
          class="size-16 rounded-full bg-slate-100 dark:bg-surface-border flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4"
        >
          <span class="material-symbols-outlined text-3xl">search_off</span>
        </div>
        <p class="text-slate-600 dark:text-text-secondary font-medium">
          No skills found in this category.
        </p>
      </div>
    </div>
  </section>
</template>
