<template>
  <section
    id="contact"
    class="flex flex-col items-center w-full bg-background-light dark:bg-background-dark py-10 lg:py-20 px-4 md:px-10 lg:px-40"
  >
    <div class="w-full max-w-[1200px]">
      <!-- Main Grid Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <!-- Left Column: Contact Info & Map -->
        <div class="flex flex-col gap-8 order-2 lg:order-1">
          <div class="flex flex-col gap-2">
            <h1
              class="text-slate-900 dark:text-white tracking-tight text-[32px] md:text-5xl font-bold leading-tight"
            >
              Ready to build something amazing?
            </h1>
            <p
              class="text-slate-600 dark:text-gray-400 text-base md:text-lg font-normal leading-relaxed pt-2"
            >
              I am currently available for freelance projects and open contract
              roles. Drop a line if you have a question or just want to say hi.
            </p>
          </div>
          <div class="flex flex-col gap-4 mt-4">
            <!-- Email Card -->
            <a
              class="group flex items-center gap-4 bg-white dark:bg-[#1e293b] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:border-primary/50 hover:shadow-md cursor-pointer"
              href="mailto:savaliyaharsh385@gmail.com"
            >
              <div
                class="text-primary flex items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-white shrink-0 size-12 transition-colors"
              >
                <span class="material-symbols-outlined" style="font-size: 24px"
                  >mail</span
                >
              </div>
              <div class="flex flex-col overflow-hidden">
                <span
                  class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >Email Me</span
                >
                <p
                  class="text-slate-900 dark:text-white text-base font-medium leading-normal truncate group-hover:text-primary transition-colors"
                >
                  savaliyaharsh385@gmail.com
                </p>
              </div>
              <span
                class="material-symbols-outlined ml-auto text-gray-400 group-hover:text-primary transition-colors"
                >arrow_outward</span
              >
            </a>
            <!-- Phone Card -->
            <a
              class="group flex items-center gap-4 bg-white dark:bg-[#1e293b] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:border-primary/50 hover:shadow-md cursor-pointer"
              href="tel:+919714628088"
            >
              <div
                class="text-primary flex items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-white shrink-0 size-12 transition-colors"
              >
                <span class="material-symbols-outlined" style="font-size: 24px"
                  >call</span
                >
              </div>
              <div class="flex flex-col overflow-hidden">
                <span
                  class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >Call Me</span
                >
                <p
                  class="text-slate-900 dark:text-white text-base font-medium leading-normal truncate group-hover:text-primary transition-colors"
                >
                  +91 97146 28088
                </p>
              </div>
              <span
                class="material-symbols-outlined ml-auto text-gray-400 group-hover:text-primary transition-colors"
                >arrow_outward</span
              >
            </a>
            <!-- LinkedIn Card -->
            <a
              class="group flex items-center gap-4 bg-white dark:bg-[#1e293b] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:border-primary/50 hover:shadow-md cursor-pointer"
              href="https://www.linkedin.com/in/harsh-savaliya"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div
                class="text-primary flex items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-white shrink-0 size-12 transition-colors"
              >
                <span class="material-symbols-outlined" style="font-size: 24px"
                  >link</span
                >
              </div>
              <div class="flex flex-col overflow-hidden">
                <span
                  class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >Connect</span
                >
                <p
                  class="text-slate-900 dark:text-white text-base font-medium leading-normal truncate group-hover:text-primary transition-colors"
                >
                  www.linkedin.com/in/harsh-savaliya
                </p>
              </div>
              <span
                class="material-symbols-outlined ml-auto text-gray-400 group-hover:text-primary transition-colors"
                >arrow_outward</span
              >
            </a>
          </div>
          <!-- Decorative Map/Abstract Element -->
          <div
            class="relative w-full h-48 rounded-xl overflow-hidden mt-4 group"
          >
            <div
              class="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-600/20 mix-blend-overlay z-10"
            ></div>
            <img
              class="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700"
              alt="Abstract dark map background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwGHuulg2LrM44RnfbOC43TNQtOxc8TRpI0Na003ryzIOO7eokmum55tsOgHmiuoGlilWKtmIB2mteula495GhepwlVNnAJg1FX-lsQjlZoA8qvb_fGa6Ot3JkxilkYjJ2yBEVKCRNbWbJMtn2nfUzNtSCgGXuPnWI3lvC9DwBHgxqMm6RaqTKU0erJ45WzgJ0_9qSqn0uGOkjfG5iSDn7y-sH9HxelyzN7CxYqPviicrb3eHqiROzIxpbQ1jFzkp9SuvHQzGpEZa8"
            />
            <div class="absolute bottom-4 left-4 z-20">
              <div
                class="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10"
              >
                <div
                  class="w-2 h-2 rounded-full bg-green-500 animate-pulse"
                ></div>
                <span class="text-xs font-medium text-white"
                  >Based in India, Available Globally</span
                >
              </div>
            </div>
          </div>
        </div>
        <!-- Right Column: Contact Form -->
        <div class="flex flex-col order-1 lg:order-2">
          <div
            class="bg-white dark:bg-[#1c232b] rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-800"
          >
            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Send a message
            </h3>
            <form action="#" class="flex flex-col gap-5">
              <!-- Name Field -->
              <div class="flex flex-col gap-2">
                <label
                  class="text-sm font-medium text-slate-700 dark:text-gray-300"
                  for="name"
                  >Your Name</label
                >
                <div class="relative group">
                  <div
                    class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                  >
                    <span
                      class="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors"
                      style="font-size: 20px"
                      >person</span
                    >
                  </div>
                  <input
                    class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-[#111418] border border-gray-200 dark:border-gray-700 rounded-lg text-slate-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-body"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    type="text"
                  />
                </div>
              </div>
              <!-- Email Field -->
              <div class="flex flex-col gap-2">
                <label
                  class="text-sm font-medium text-slate-700 dark:text-gray-300"
                  for="email"
                  >Your Email</label
                >
                <div class="relative group">
                  <div
                    class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                  >
                    <span
                      class="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors"
                      style="font-size: 20px"
                      >email</span
                    >
                  </div>
                  <input
                    class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-[#111418] border border-gray-200 dark:border-gray-700 rounded-lg text-slate-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-body"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    type="email"
                  />
                </div>
              </div>
              <!-- Message Field -->
              <div class="flex flex-col gap-2">
                <label
                  class="text-sm font-medium text-slate-700 dark:text-gray-300"
                  for="message"
                  >Tell me about your project</label
                >
                <div class="relative group">
                  <textarea
                    class="w-full p-4 bg-gray-50 dark:bg-[#111418] border border-gray-200 dark:border-gray-700 rounded-lg text-slate-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none font-body"
                    id="message"
                    name="message"
                    placeholder="I need a full stack developer for..."
                    rows="5"
                  ></textarea>
                </div>
              </div>
              <!-- Submit Button -->
              <button
                class="mt-2 w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-6 rounded-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                type="submit"
              >
                <span>Send Message</span>
                <span class="material-symbols-outlined" style="font-size: 20px"
                  >send</span
                >
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
