<script setup lang="ts">
const scrollToContact = () => {
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <div class="relative flex flex-col justify-center min-h-screen pt-16">
    <!-- Background Elements -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <!-- Abstract Blur Top Right -->
      <div
        class="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50 dark:opacity-30"
      ></div>
      <!-- Abstract Blur Bottom Left -->
      <div
        class="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] mix-blend-screen opacity-50 dark:opacity-30"
      ></div>
    </div>
    <div class="layout-container flex grow flex-col relative z-10">
      <div
        class="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-10 lg:py-20"
      >
        <div
          class="layout-content-container flex flex-col max-w-[1280px] flex-1"
        >
          <div class="@container">
            <div
              class="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16"
            >
              <!-- Left Content -->
              <div
                class="flex flex-col flex-1 gap-8 text-center lg:text-left items-center lg:items-start"
              >
                <div class="flex flex-col gap-4">
                  <div
                    class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit mx-auto lg:mx-0"
                  >
                    <span class="relative flex h-2 w-2">
                      <span
                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                      ></span>
                      <span
                        class="relative inline-flex rounded-full h-2 w-2 bg-green-500"
                      ></span>
                    </span>
                    <span
                      class="text-xs font-bold text-primary tracking-wide uppercase"
                      >Available for work</span
                    >
                  </div>
                  <h1
                    class="text-slate-900 dark:text-white text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
                  >
                    Hi, I'm
                    <span
                      class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400"
                      >Harsh Savaliya</span
                    >.
                  </h1>
                  <h2
                    class="text-slate-600 dark:text-slate-400 text-lg sm:text-xl lg:text-2xl font-normal leading-relaxed max-w-[600px]"
                  >
                    Full Stack Developer specializing in
                    <span class="text-slate-900 dark:text-white font-medium"
                      >Vue.js</span
                    >
                    &amp;
                    <span class="text-slate-900 dark:text-white font-medium"
                      >Node.js</span
                    >
                    ecosystem. I engineer scalable web applications and
                    intuitive user interfaces.
                  </h2>
                </div>
                <div
                  class="flex flex-wrap gap-4 w-full justify-center lg:justify-start"
                >
                  <button
                    @click="scrollToContact"
                    class="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-blue-600 text-white text-base font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
                  >
                    Let's Build Together
                  </button>
                  <!-- <button
                    class="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-900 dark:text-white text-base font-bold transition-all"
                  >
                    View Projects
                  </button> -->
                </div>
                <!-- Tech Stack Chips -->
                <div class="pt-6 w-full">
                  <p
                    class="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-4 text-center lg:text-left"
                  >
                    Tech Stack Expertise
                  </p>
                  <div
                    class="flex flex-wrap gap-3 justify-center lg:justify-start"
                  >
                    <!-- Vue.js -->
                    <div
                      class="group flex h-10 items-center gap-x-2.5 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors px-3 shadow-sm"
                    >
                      <span
                        class="material-symbols-outlined text-green-500 group-hover:scale-110 transition-transform text-[20px]"
                        >code</span
                      >
                      <span
                        class="text-slate-700 dark:text-slate-200 text-sm font-medium"
                        >Vue.js</span
                      >
                    </div>
                    <!-- Nuxt -->
                    <div
                      class="group flex h-10 items-center gap-x-2.5 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors px-3 shadow-sm"
                    >
                      <span
                        class="material-symbols-outlined text-green-400 group-hover:scale-110 transition-transform text-[20px]"
                        >layers</span
                      >
                      <span
                        class="text-slate-700 dark:text-slate-200 text-sm font-medium"
                        >Nuxt</span
                      >
                    </div>
                    <!-- Node.js -->
                    <div
                      class="group flex h-10 items-center gap-x-2.5 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors px-3 shadow-sm"
                    >
                      <span
                        class="material-symbols-outlined text-green-600 group-hover:scale-110 transition-transform text-[20px]"
                        >dns</span
                      >
                      <span
                        class="text-slate-700 dark:text-slate-200 text-sm font-medium"
                        >Node.js</span
                      >
                    </div>
                    <!-- TypeScript -->
                    <div
                      class="group flex h-10 items-center gap-x-2.5 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors px-3 shadow-sm"
                    >
                      <span
                        class="material-symbols-outlined text-blue-500 group-hover:scale-110 transition-transform text-[20px]"
                        >data_object</span
                      >
                      <span
                        class="text-slate-700 dark:text-slate-200 text-sm font-medium"
                        >TypeScript</span
                      >
                    </div>
                    <!-- Tailwind -->
                    <div
                      class="group flex h-10 items-center gap-x-2.5 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors px-3 shadow-sm"
                    >
                      <span
                        class="material-symbols-outlined text-cyan-400 group-hover:scale-110 transition-transform text-[20px]"
                        >css</span
                      >
                      <span
                        class="text-slate-700 dark:text-slate-200 text-sm font-medium"
                        >Tailwind</span
                      >
                    </div>
                  </div>
                </div>
              </div>
              <!-- Right Visual / Image -->
              <div
                class="w-full lg:w-1/2 flex justify-center lg:justify-end relative"
              >
                <!-- Decorative abstract visual -->
                <div class="relative w-full max-w-[500px] aspect-square">
                  <!-- Gradient blob behind -->
                  <div
                    class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-br from-primary to-purple-600 rounded-full blur-[60px] opacity-40 animate-pulse"
                  ></div>
                  <!-- Main Image Card -->
                  <div
                    class="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 bg-surface-light dark:bg-surface-dark"
                  >
                    <!-- Code Editor Mockup Header -->
                    <div
                      class="h-8 bg-slate-100 dark:bg-[#283039] flex items-center px-4 gap-2 border-b border-slate-200 dark:border-slate-700"
                    >
                      <div class="w-3 h-3 rounded-full bg-red-500"></div>
                      <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div class="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <!-- Image Content -->
                    <div
                      class="w-full h-[calc(100%-32px)] bg-cover bg-center"
                      data-alt="Modern computer screen displaying code with syntax highlighting in a dark environment"
                      style="
                        background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBA5h9UoPRreyTBwXnXuheCUfq_cIawyeRXYxYJ_DidgYDkA9yVH5oCJUasVlfzltEupxK6Vz8Op4kyXo2uI0HUs2YJJPgHWKMipbLs3sTc4obmuSlvhUZbUUZ6r_SYBSrOpg3acH8L7mdKPnjAF8GPzGe6hI9fCctp8GjD-wSRpWRxoHuDMJvi_cGQ-jeruKtvC3tvgiL1C3XIsDWbIkHTAqfTUynuMuvGqm2gF36_B6tt0RB7fNcx1w7zqZ4IqfxaKcbD0RMzlBBh');
                      "
                    >
                      <div
                        class="absolute inset-0 bg-primary/10 mix-blend-overlay"
                      ></div>
                    </div>
                  </div>
                  <!-- Floating Card 1 -->
                  <div
                    class="absolute -bottom-6 -left-4 lg:-left-12 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-bounce"
                    style="animation-duration: 3s"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500"
                    >
                      <span class="material-symbols-outlined"
                        >check_circle</span
                      >
                    </div>
                    <div>
                      <p
                        class="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase"
                      >
                        Projects Completed
                      </p>
                      <p
                        class="text-lg font-bold text-slate-900 dark:text-white"
                      >
                        50+
                      </p>
                    </div>
                  </div>
                  <!-- Floating Card 2 -->
                  <div
                    class="absolute -top-6 -right-4 lg:-right-8 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-bounce"
                    style="animation-duration: 4s; animation-delay: 1s"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-primary"
                    >
                      <span class="material-symbols-outlined">star</span>
                    </div>
                    <div>
                      <p
                        class="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase"
                      >
                        Client Satisfaction
                      </p>
                      <p
                        class="text-lg font-bold text-slate-900 dark:text-white"
                      >
                        100%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
