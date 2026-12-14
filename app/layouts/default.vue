<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:py-14">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
