<script setup>
import { useRoute } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'
const route = useRoute()
</script>

<template>
  <div class="placeholder-layout" dir="rtl">
    <AppSidebar />
    <main><h1>{{ route.meta.title }}</h1></main>
  </div>
</template>

<style scoped>
.placeholder-layout { display: flex; min-height: 100vh; background: #f7f9f5; color: #424242; font-family: Tahoma, Arial, sans-serif; }
main { flex: 1; min-width: 0; padding: 26px 29px; }
h1 { margin: 0; color: #111; font-size: 22px; font-weight: 700; }
@media (max-width: 700px) { .placeholder-layout { display: block; } main { padding: 24px 18px; } }
</style>
