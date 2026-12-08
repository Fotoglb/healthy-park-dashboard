<template>
  <main class="dashboard" dir="rtl">
    <AppSidebar />
    <section class="dashboard-main">
      <header class="page-header">
        <div><p>الرئيسية ‹ نظرة عامة</p><h1>نظرة عامة</h1></div>
        <button class="primary" @click="showCreate = true">إنشاء اشتراك جديد <b>＋</b></button>
      </header>
      <div class="stats-grid">
        <article v-for="stat in stats" :key="stat.label" class="stat-card"><span>{{ stat.label }}</span><strong>{{ stat.value }}</strong></article>
      </div>
      <CreateSubscription v-if="showCreate" @close="showCreate = false" @saved="showCreate = false" />
      <div class="panels">
        <section class="panel actions-panel"><h2>تحتاج إجراء الآن</h2><p v-if="!actions.length" class="quiet">لا توجد إجراءات مطلوبة</p><RouterLink v-for="action in actions" :key="action.label" :to="action.to" class="action-row"><span>{{ action.label }}</span><b>{{ action.count }}</b></RouterLink></section>
        <section class="panel chart-panel"><h2>الطلبات آخر 7 أيام</h2><div class="chart" role="img" aria-label="رسم بياني لعدد الطلبات خلال آخر سبعة أيام"><div v-for="(value,index) in weeklyOrders" :key="weekdays[index]" class="bar-wrap"><div class="bar" :style="{height:`${Math.max(8,value/maxOrders*156)}px`}" :title="`${value} طلب`"></div><b>{{ weekdays[index] }}</b></div></div></section>
      </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import CreateSubscription from '@/components/CreateSubscription.vue'
import { getDashboardSummary } from '@/services/dashboard'

const showCreate = ref(false)
const stats = ref([])
const weeklyOrders = ref([])
const weekdays = ref([])
const actions = ref([])
const maxOrders = ref(1)
onMounted(async () => {
  const summary = await getDashboardSummary()
  stats.value = summary.stats
  weeklyOrders.value = summary.weeklyOrders
  weekdays.value = summary.weekdays
  actions.value = summary.actions
  maxOrders.value = Math.max(...weeklyOrders.value, 1)
})
</script>

<style scoped>
.dashboard{min-height:100vh;display:flex;background:#f7f9f5;color:#252a24;font-family:Tahoma,Arial,sans-serif}.dashboard-main{min-width:0;flex:1;padding:28px 30px 48px}.page-header{display:flex;align-items:center;justify-content:space-between;min-height:82px;margin-bottom:18px}.page-header p{margin:0 0 8px;color:#999;font-size:11px}.page-header h1{margin:0;font-size:22px;color:#111}.primary{height:38px;padding:0 18px;border:0;border-radius:4px;background:#4b801e;color:#fff;font:12px Tahoma}.primary b{margin-right:10px;font-size:16px}.stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}.stat-card{height:124px;display:flex;flex-direction:column;justify-content:center;padding:22px;border-radius:6px;background:#fff;text-align:right}.stat-card span{color:#999;font-size:11px}.stat-card strong{margin-top:8px;color:#000;font-size:38px;line-height:1}.panels{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px;align-items:stretch}.panel{min-height:274px;padding:22px 24px;border-radius:12px;background:#fff}.panel h2{margin:0;color:#252a24;font-size:16px}.chart{height:200px;display:flex;align-items:flex-end;justify-content:space-around;gap:18px;padding:12px 0 0}.bar-wrap{height:100%;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;color:#697265;font-size:12px}.bar{width:30px;max-height:156px;border-radius:9px 9px 0 0;background:#599425}.quiet{margin-top:28px;color:#999;font-size:12px}.action-row{display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid #f1f1f1;color:#555;text-decoration:none}.action-row b{color:#4b801e}@media(max-width:850px){.dashboard-main{padding:18px 14px}.stats-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.panels{grid-template-columns:1fr}.page-header{gap:12px}}@media(max-width:520px){.dashboard{display:block}.stats-grid{grid-template-columns:1fr 1fr}.stat-card{height:100px;padding:14px}.stat-card strong{font-size:30px}.page-header h1{font-size:19px}.primary{padding:0 10px}}
</style>
