<script setup lang="ts">
const scrollToContact = () => {
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <section
    id="about"
    class="relative flex flex-col items-center justify-center py-10 lg:py-20 px-4 md:px-10 lg:px-40"
  >
    <div class="w-full max-w-[1200px]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <!-- Profile Visual (Left Column) -->
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="relative group">
            <!-- Glow effect -->
            <div
              class="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"
            ></div>
            <!-- Image Container -->
            <div
              class="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-surface-dark border border-surface-border"
            >
              <div
                class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Professional portrait of Harsh Savaliya standing against a modern blurred background"
                style="background-image: url('/profile.jpg')"
              ></div>
              <div
                class="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"
              ></div>
              <!-- Floating Detail on Image -->
              <div
                class="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-surface-dark/90 backdrop-blur-sm border border-surface-border shadow-xl"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary"
                  >
                    <span class="material-symbols-outlined text-xl"
                      >verified</span
                    >
                  </div>
                  <div>
                    <p class="text-white text-sm font-bold">Open for Work</p>
                    <p class="text-text-secondary text-xs">
                      Available for new projects
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Stats Grid for Mobile (Hidden on Desktop, or part of flow) -->
          <div class="lg:hidden grid grid-cols-2 gap-3">
            <div
              class="flex flex-col items-center justify-center gap-1 rounded-lg border border-surface-border bg-surface-dark p-4"
            >
              <span class="material-symbols-outlined text-primary mb-1"
                >calendar_month</span
              >
              <h2 class="text-white text-lg font-bold">3+ Years</h2>
              <p class="text-text-secondary text-xs">Experience</p>
            </div>
            <div
              class="flex flex-col items-center justify-center gap-1 rounded-lg border border-surface-border bg-surface-dark p-4"
            >
              <span class="material-symbols-outlined text-primary mb-1"
                >deployed_code</span
              >
              <h2 class="text-white text-lg font-bold">20+</h2>
              <p class="text-text-secondary text-xs">Projects</p>
            </div>
          </div>
        </div>
        <!-- Bio Content (Right Column) -->
        <div class="lg:col-span-7 flex flex-col gap-8">
          <!-- Header Section -->
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <span class="h-px w-8 bg-primary"></span>
              <span
                class="text-primary text-sm font-bold uppercase tracking-widest"
                >About Me</span
              >
            </div>
            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight"
            >
              Building Scalable <br />
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400"
                >Web Solutions</span
              >
            </h1>
          </div>
          <!-- Main Description -->
          <div
            class="prose prose-lg text-slate-600 dark:text-text-secondary leading-relaxed"
          >
            <p class="mb-4">
              I am a
              <span class="text-slate-900 dark:text-white font-medium"
                >Full Stack Developer</span
              >
              specializing in the JavaScript ecosystem. My passion lies in
              architecting fast, SEO-friendly, and maintainable applications
              that solve real business problems.
            </p>
            <p>
              With a strong foundation in
              <span class="text-primary">Vue.js</span> and
              <span class="text-primary">Node.js</span>, I bridge the gap
              between complex backend logic and intuitive frontend design. I
              don't just write code; I build digital experiences that drive
              growth.
            </p>
          </div>
          <!-- Tech Stack Chips -->
          <div class="flex flex-col gap-3">
            <h3
              class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider"
            >
              Core Technologies
            </h3>
            <div class="flex flex-wrap gap-2">
              <div
                class="group flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-200 dark:bg-surface-border hover:bg-primary/10 dark:hover:bg-primary/20 hover:ring-1 hover:ring-primary transition-all cursor-default px-4"
              >
                <span
                  class="material-symbols-outlined text-[18px] text-slate-700 dark:text-white group-hover:text-primary"
                  >data_object</span
                >
                <p
                  class="text-slate-900 dark:text-white text-sm font-medium group-hover:text-primary"
                >
                  Vue.js
                </p>
              </div>
              <div
                class="group flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-200 dark:bg-surface-border hover:bg-primary/10 dark:hover:bg-primary/20 hover:ring-1 hover:ring-primary transition-all cursor-default px-4"
              >
                <span
                  class="material-symbols-outlined text-[18px] text-slate-700 dark:text-white group-hover:text-primary"
                  >layers</span
                >
                <p
                  class="text-slate-900 dark:text-white text-sm font-medium group-hover:text-primary"
                >
                  Nuxt
                </p>
              </div>
              <div
                class="group flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-200 dark:bg-surface-border hover:bg-primary/10 dark:hover:bg-primary/20 hover:ring-1 hover:ring-primary transition-all cursor-default px-4"
              >
                <span
                  class="material-symbols-outlined text-[18px] text-slate-700 dark:text-white group-hover:text-primary"
                  >dns</span
                >
                <p
                  class="text-slate-900 dark:text-white text-sm font-medium group-hover:text-primary"
                >
                  Node.js
                </p>
              </div>
              <div
                class="group flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-200 dark:bg-surface-border hover:bg-primary/10 dark:hover:bg-primary/20 hover:ring-1 hover:ring-primary transition-all cursor-default px-4"
              >
                <span
                  class="material-symbols-outlined text-[18px] text-slate-700 dark:text-white group-hover:text-primary"
                  >code</span
                >
                <p
                  class="text-slate-900 dark:text-white text-sm font-medium group-hover:text-primary"
                >
                  JavaScript
                </p>
              </div>
              <div
                class="group flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-200 dark:bg-surface-border hover:bg-primary/10 dark:hover:bg-primary/20 hover:ring-1 hover:ring-primary transition-all cursor-default px-4"
              >
                <span
                  class="material-symbols-outlined text-[18px] text-slate-700 dark:text-white group-hover:text-primary"
                  >style</span
                >
                <p
                  class="text-slate-900 dark:text-white text-sm font-medium group-hover:text-primary"
                >
                  Tailwind CSS
                </p>
              </div>
            </div>
          </div>
          <!-- Stats / Highlights (Desktop View) -->
          <div class="hidden lg:grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              class="flex flex-col gap-1 p-4 rounded-xl border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark/50 hover:bg-slate-50 dark:hover:bg-surface-border/50 transition-colors"
            >
              <div class="text-primary mb-2" style="font-size: 0">
                <!-- Fix for unwanted spacing -->
                <span class="material-symbols-outlined text-3xl"
                  >calendar_month</span
                >
              </div>
              <h2
                class="text-slate-900 dark:text-white text-lg font-bold leading-tight"
              >
                3+ Years
              </h2>
              <p class="text-slate-500 dark:text-text-secondary text-sm">
                Experience
              </p>
            </div>
            <div
              class="flex flex-col gap-1 p-4 rounded-xl border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark/50 hover:bg-slate-50 dark:hover:bg-surface-border/50 transition-colors"
            >
              <div class="text-primary mb-2" style="font-size: 0">
                <span class="material-symbols-outlined text-3xl"
                  >deployed_code</span
                >
              </div>
              <h2
                class="text-slate-900 dark:text-white text-lg font-bold leading-tight"
              >
                20+ Projects
              </h2>
              <p class="text-slate-500 dark:text-text-secondary text-sm">
                Delivered
              </p>
            </div>
            <div
              class="flex flex-col gap-1 p-4 rounded-xl border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark/50 hover:bg-slate-50 dark:hover:bg-surface-border/50 transition-colors"
            >
              <div class="text-primary mb-2" style="font-size: 0">
                <span class="material-symbols-outlined text-3xl"
                  >work_history</span
                >
              </div>
              <h2
                class="text-slate-900 dark:text-white text-lg font-bold leading-tight"
              >
                Freelance
              </h2>
              <p class="text-slate-500 dark:text-text-secondary text-sm">
                Available
              </p>
            </div>
          </div>
          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="/Harsh_Savaliya_Resume.pdf"
              download="Harsh_Savaliya_Resume.pdf"
              class="group flex min-w-[140px] cursor-pointer items-center justify-center gap-2 rounded-lg h-12 px-6 bg-primary hover:bg-blue-600 transition-all text-white text-sm font-bold shadow-lg shadow-primary/25"
            >
              <span
                class="material-symbols-outlined text-[20px] transition-transform group-hover:-translate-y-0.5"
                >download</span
              >
              <span class="truncate">Download Resume</span>
            </a>
            <button
              @click="scrollToContact"
              class="group flex min-w-[140px] cursor-pointer items-center justify-center gap-2 rounded-lg h-12 px-6 bg-transparent border border-slate-300 dark:border-surface-border hover:border-primary text-slate-900 dark:text-white hover:text-primary hover:bg-slate-100 dark:hover:bg-surface-border/50 transition-all text-sm font-bold"
            >
              <span
                class="material-symbols-outlined text-[20px] transition-transform group-hover:rotate-12"
                >mail</span
              >
              <span class="truncate">Contact Me</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
