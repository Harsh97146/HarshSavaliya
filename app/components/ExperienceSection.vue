<template>
  <div
    id="experience"
    class="layout-container flex h-full grow flex-col w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"
  >
    <!-- Section Header -->
    <div class="flex flex-col items-start mb-16 max-w-3xl">
      <h2
        class="text-primary font-bold text-lg md:text-xl uppercase tracking-wider mb-2"
      >
        Work History
      </h2>
      <h1
        class="text-4xl md:text-5xl font-bold leading-tight text-slate-900 dark:text-white"
      >
        Professional Experience
      </h1>
      <p
        class="mt-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
      >
        A timeline of my professional journey as a Full Stack Developer,
        specializing in Vue.js, Nuxt, and Node.js ecosystems.
      </p>
    </div>
    <!-- Timeline Container -->
    <div class="relative">
      <!-- Entry 1: Appgenix Infotech LLP -->
      <div
        class="group relative grid grid-cols-[1fr] md:grid-cols-[auto_1fr] gap-x-8 md:gap-x-12 pb-16"
      >
        <!-- Timeline Stem (Left) -->
        <div class="hidden md:flex flex-col items-center">
          <!-- Node -->
          <div
            class="relative flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 border-2 border-primary z-10 shadow-[0_0_15px_rgba(19,127,236,0.3)] group-hover:scale-110 transition-transform duration-300"
          >
            <span class="material-symbols-outlined text-primary text-[20px]"
              >code</span
            >
          </div>
          <!-- Line -->
          <div
            class="w-[2px] bg-slate-300 dark:bg-slate-700 h-full grow mt-2 group-last:hidden"
          ></div>
        </div>
        <!-- Content Card -->
        <div class="relative flex flex-col">
          <!-- Mobile Timeline Visual -->
          <div class="md:hidden flex items-center gap-4 mb-4">
            <div
              class="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 border-2 border-primary shrink-0"
            >
              <span class="material-symbols-outlined text-primary text-[20px]"
                >code</span
              >
            </div>
            <div class="h-[2px] flex-grow bg-slate-300 dark:bg-slate-700"></div>
          </div>
          <div
            class="bg-card-light dark:bg-card-dark rounded-xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <!-- Card Header -->
            <div
              class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6"
            >
              <div>
                <h3
                  class="text-2xl font-bold text-slate-900 dark:text-white mb-1"
                >
                  Full Stack Developer
                </h3>
                <div
                  class="flex items-center gap-2 text-primary font-medium text-lg"
                >
                  <span class="material-symbols-outlined text-[20px]"
                    >business</span
                  >
                  <span>Appgenix Infotech LLP</span>
                </div>
              </div>
              <div
                class="flex items-center shrink-0 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full"
              >
                <span
                  class="material-symbols-outlined text-primary text-[18px] mr-2"
                  >calendar_month</span
                >
                <span
                  class="text-primary text-sm font-semibold whitespace-nowrap"
                  >Present</span
                >
              </div>
            </div>
            <!-- Description List -->
            <div class="mb-8">
              <h4
                class="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400 font-bold mb-4"
              >
                Key Responsibilities
              </h4>
              <ul class="space-y-3">
                <li class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0"
                    >check_circle</span
                  >
                  <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Spearheaded the development of scalable web applications
                    using
                    <strong class="text-slate-900 dark:text-white font-medium"
                      >Vue.js</strong
                    >
                    and
                    <strong class="text-slate-900 dark:text-white font-medium"
                      >Nuxt</strong
                    >
                    framework, ensuring high performance and SEO optimization.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0"
                    >check_circle</span
                  >
                  <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Collaborated with cross-functional teams to define, design,
                    and ship new features, focusing on API integration and state
                    management.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0"
                    >check_circle</span
                  >
                  <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Managed freelance and contract-specific requirements,
                    delivering tailored solutions for diverse client needs
                    within tight deadlines.
                  </p>
                </li>
              </ul>
            </div>
            <!-- Tech Stack Chips -->
            <div class="border-t border-slate-200 dark:border-slate-700 pt-6">
              <div class="flex flex-wrap gap-2">
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    Vue.js
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    Nuxt
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    Node.js
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    JavaScript
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    HTML/CSS
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    API Integration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Entry 2: WebLedger -->
      <div
        class="group relative grid grid-cols-[1fr] md:grid-cols-[auto_1fr] gap-x-8 md:gap-x-12"
      >
        <!-- Timeline Stem (Left) -->
        <div class="hidden md:flex flex-col items-center">
          <!-- Node -->
          <div
            class="relative flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-600 z-10 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary/20 transition-all duration-300"
          >
            <span
              class="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors text-[20px]"
              >terminal</span
            >
          </div>
          <!-- Line (Last item needs to be hidden or transparent) -->
          <div class="w-[2px] bg-transparent h-full grow mt-2"></div>
        </div>
        <!-- Content Card -->
        <div class="relative flex flex-col">
          <!-- Mobile Timeline Visual -->
          <div class="md:hidden flex items-center gap-4 mb-4">
            <div
              class="flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-600 shrink-0"
            >
              <span
                class="material-symbols-outlined text-slate-500 dark:text-slate-400 text-[20px]"
                >terminal</span
              >
            </div>
            <div class="h-[2px] flex-grow bg-slate-300 dark:bg-slate-700"></div>
          </div>
          <div
            class="bg-card-light dark:bg-card-dark rounded-xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 opacity-90 hover:opacity-100"
          >
            <!-- Card Header -->
            <div
              class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6"
            >
              <div>
                <h3
                  class="text-2xl font-bold text-slate-900 dark:text-white mb-1"
                >
                  Developer
                </h3>
                <div
                  class="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium text-lg"
                >
                  <span class="material-symbols-outlined text-[20px]"
                    >business</span
                  >
                  <span>WebLedger</span>
                </div>
              </div>
              <div
                class="flex items-center shrink-0 bg-slate-100 dark:bg-slate-800 px-4 py-1.5 rounded-full"
              >
                <span
                  class="material-symbols-outlined text-slate-500 text-[18px] mr-2"
                  >history</span
                >
                <span
                  class="text-slate-600 dark:text-slate-400 text-sm font-semibold whitespace-nowrap"
                  >Previous</span
                >
              </div>
            </div>
            <!-- Description List -->
            <div class="mb-8">
              <h4
                class="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400 font-bold mb-4"
              >
                Key Contributions
              </h4>
              <ul class="space-y-3">
                <li class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-slate-400 dark:text-slate-500 text-[20px] mt-0.5 shrink-0"
                    >arrow_right_alt</span
                  >
                  <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Contributed to the maintenance and enhancement of existing
                    software solutions, ensuring system stability and uptime.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-slate-400 dark:text-slate-500 text-[20px] mt-0.5 shrink-0"
                    >arrow_right_alt</span
                  >
                  <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Implemented responsive user interfaces ensuring
                    cross-browser compatibility and mobile responsiveness.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-slate-400 dark:text-slate-500 text-[20px] mt-0.5 shrink-0"
                    >arrow_right_alt</span
                  >
                  <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Assisted in database management and SQL query optimization
                    for faster data retrieval.
                  </p>
                </li>
              </ul>
            </div>
            <!-- Tech Stack Chips -->
            <div class="border-t border-slate-200 dark:border-slate-700 pt-6">
              <div class="flex flex-wrap gap-2">
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    JavaScript
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    HTML/CSS
                  </p>
                </div>
                <div
                  class="flex h-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#283039] px-3 transition hover:bg-slate-200 dark:hover:bg-[#323c47] cursor-default"
                >
                  <p class="text-slate-700 dark:text-white text-sm font-medium">
                    SQL
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
