<script setup>
import { ref } from 'vue'
import { navigation } from '@/navigation'
const expanded = ref(false)
const logoSrc = '/images/logo-01%201.svg'
const logoFailed = ref(false)
</script>

<template>
  <aside class="app-sidebar" dir="rtl">
    <RouterLink class="app-brand" to="/" aria-label="الذهاب إلى نظرة عامة">
      <img v-if="!logoFailed" class="app-brand-logo" :src="logoSrc" alt="Healthy Park" @error="logoFailed = true" />
      <span v-else class="app-brand-mark" aria-label="Healthy Park">Healthy<br />Park</span>
    </RouterLink>
    <button class="menu-toggle" type="button" :aria-expanded="expanded" aria-controls="sidebar-links" @click="expanded = !expanded">القائمة الرئيسية</button>
    <nav id="sidebar-links" :class="{ expanded }" aria-label="القائمة الرئيسية">
      <section v-for="group in navigation" :key="group.title">
        <h2>{{ group.title }}</h2>
        <RouterLink v-for="item in group.items" :key="item.path" :to="item.path" exact-active-class="active" @click="expanded = false">{{ item.title }}</RouterLink>
      </section>
    </nav>
  </aside>
</template>

<style scoped>
.app-sidebar { width: 188px; flex: 0 0 188px; padding: 0 14px 18px; background: #fff; border-left: 1px solid #eef0ed; font-family: Tahoma, Arial, sans-serif; }
.app-brand { height: 92px; display: flex; align-items: center; justify-content: center; padding: 8px; border-bottom: 1px solid #f2f3f1; text-decoration:none; }
.app-brand-logo { display: block; width: 132px; height: 78px; object-fit: contain; flex: 0 0 auto; }
.app-brand-mark { color: #78a329; font-family: Georgia, serif; font-size: 19px; line-height: .78; text-align: center; }
nav { padding-top: 12px; }
h2 { margin: 8px 0 1px; padding: 7px 12px 3px; color: #202020; font-size: 14px; font-weight: 700; }
a { display: block; padding: 7px 12px; color: #686868; font-size: 11px; text-decoration: none; }
a.active, a:hover { border-radius: 0 5px 5px 0; background: #e7f3dc; color: #4b7f20; }
a.active { font-weight: 700; }
a:focus-visible, button:focus-visible { outline: 2px solid #4b7f20; outline-offset: 2px; }
.menu-toggle { display: none; }
@media (max-width: 700px) {
  .app-sidebar { width: 100%; flex-basis: auto; }
  .menu-toggle { display: block; padding: 8px 12px; border: 1px solid #d7e5d0; border-radius: 4px; background: white; color: #4b7f20; cursor: pointer; }
  nav { display: none; }
  nav.expanded { display: block; }
}
</style>
