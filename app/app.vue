<script setup lang="ts">
const { baseURL } = useRuntimeConfig().app

useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}logo.svg` }],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
