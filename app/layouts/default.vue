<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="sr-only bg-ink px-3 py-2 text-[13px] text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10"
    >
      Skip to content
    </a>
    <AppHeader />
    <main id="main" class="wrap flex-1 pt-14 pb-24 md:pt-24 md:pb-32">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
