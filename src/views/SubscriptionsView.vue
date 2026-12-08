<template>
  <main class="subscriptions" dir="rtl">
    <AppSidebar />
    <section class="content">
      <div class="topbar"><div class="breadcrumbs">إدارة الاشتراكات <span>‹</span> الاشتراكات</div><h1>الاشتراكات</h1><button class="create-btn" @click="showCreate = true">إنشاء اشتراك جديد <b>＋</b></button></div>
      <div class="stats"><article><span>إجمالي الاشتراكات</span><strong>{{ rows.length }}</strong></article><article><span>نشط</span><strong>{{ rows.filter(r => r.status === 'نشط').length }}</strong></article><article><span>مجمد</span><strong>{{ rows.filter(r => r.status === 'مجمد').length }}</strong></article></div>
      <div class="filters"><button v-for="status in ['الكل', 'نشط', 'مجمد', 'منتهي']" :key="status" :class="{selected: activeStatus === status}" @click="activeStatus = status">{{ status }}</button><div class="search"><input v-model="query" placeholder="إبحث في هذه الصفحة..." /><span>⌕</span></div></div>
      <p v-if="error" role="alert">{{ error }} <button @click="load">إعادة المحاولة</button></p>
      <div class="table-box" :aria-busy="loading">
        <table><thead><tr><th>رقم الاشتراك</th><th>الباقة</th><th>العميل</th><th>المدينة</th><th>الخدمة</th><th>القسيمة</th><th>الحالة</th><th>الأيام المتبقية</th><th>الأيام المجمدة</th><th>إجراءات</th></tr></thead><tbody>
          <tr v-if="loading"><td colspan="10">جارٍ تحميل الاشتراكات...</td></tr>
          <tr v-else-if="!visibleRows.length"><td colspan="10">لا توجد اشتراكات</td></tr>
          <tr v-for="row in visibleRows" :key="row.id"><td>{{ row.id }}</td><td>{{ row.plan }}</td><td>{{ row.customer }}</td><td>{{ row.city }}</td><td>{{ row.service }}</td><td>{{ row.coupon }}</td><td><span class="status" :class="({نشط:'green',مجمد:'orange',منتهي:'gray'})[row.status]">{{ row.status }}</span></td><td>{{ row.left }}</td><td>{{ row.frozen }}</td><td><button class="details">تفاصيل</button></td></tr>
        </tbody></table>
        <div class="pagination"><button :disabled="page===1" @click="page--">‹</button><button v-for="n in pages" :key="n" :class="{current:page===n}" @click="page=n">{{ n }}</button><button :disabled="page===pages" @click="page++">›</button><select v-model.number="size"><option :value="10">10</option><option :value="20">20</option><option :value="50">50</option></select><span>عرض</span></div>
      </div>
      <CreateSubscription v-if="showCreate" @close="showCreate = false" @saved="saved" />
    </section>
  </main>
</template>
<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import CreateSubscription from '@/components/CreateSubscription.vue'
import { listSubscriptions } from '@/services/subscriptions'
import AppSidebar from '@/components/AppSidebar.vue'
const query = ref('')
const rows = ref([])
const showCreate = ref(false)
const activeStatus = ref('الكل')
const loading = ref(false)
const error = ref('')
const page = ref(1)
const size = ref(10)
let latestRequest = 0
async function load() {
  const request = ++latestRequest
  loading.value = true
  error.value = ''
  try {
    const params = { search: query.value }
    if (activeStatus.value !== 'الكل') params.status = activeStatus.value
    const result = await listSubscriptions(params)
    if (request === latestRequest) rows.value = result
  } catch {
    if (request === latestRequest) error.value = 'تعذر تحميل الاشتراكات'
  } finally {
    if (request === latestRequest) loading.value = false
  }
}
function saved() { showCreate.value = false; load() }
onMounted(load)
watch([query,activeStatus], () => { page.value = 1; load() })
watch(size, () => { page.value = 1 })
const pages = computed(() => Math.max(1, Math.ceil(rows.value.length / size.value)))
const visibleRows = computed(() => loading.value ? [] : rows.value.slice((page.value-1)*size.value, page.value*size.value))
</script>
<style scoped>
.subscriptions{min-height:100vh;display:flex;background:#f7f9f5;color:#424242;font-family:Tahoma,Arial,sans-serif}.sidebar{width:188px;flex:0 0 188px;padding:0 14px;border-left:1px solid #eef0ed;background:#fff}.brand{height:67px;display:flex;align-items:center;gap:7px;padding:0 8px;border-bottom:1px solid #f2f3f1}.brand-mark{color:#78a329;font-family:Georgia,serif;font-size:19px;font-weight:700;line-height:.78;text-align:center}.brand-title{font-size:10px;font-weight:700}nav{padding-top:12px}nav a,.nav-label{display:block;padding:7px 12px;color:#686868;font-size:11px;text-decoration:none;text-align:right}nav a.active,nav a:hover{border-radius:0 5px 5px 0;background:#e7f3dc;color:#4b7f20;font-weight:700}.nav-label{margin:8px 0 1px;padding-bottom:3px;color:#202020;font-size:14px;font-weight:700}.content{min-width:0;flex:1;padding:0 29px 14px;overflow:hidden}.topbar{position:relative;height:100px;padding-top:22px}.breadcrumbs{color:#999;font-size:11px}.breadcrumbs span{padding:0 8px;font-size:18px}.topbar h1{margin:10px 0 0;color:#111;font-size:22px}.create-btn{position:absolute;top:34px;left:0;height:29px;padding:0 12px;border:0;border-radius:4px;background:#4b851e;color:#fff;font-family:inherit;font-size:11px}.create-btn b{margin-right:9px;font-size:16px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:19px}.stats article{height:97px;padding:17px 21px;border-radius:5px;background:#fff}.stats span{color:#777;font-size:11px}.stats strong{display:block;margin-top:10px;color:#000;font-size:34px;line-height:1}.filters{display:flex;align-items:center;gap:12px;height:61px}.filters button{height:34px;padding:0 16px;border:1px solid #e9e9e9;border-radius:19px;background:#fff;color:#555;font-family:inherit;font-size:11px}.filters .selected{border-color:#4b851e;background:#4b851e;color:#fff}.search{position:relative;flex:1;order:-1}.search input{width:100%;height:40px;padding:0 16px 0 42px;border:2px solid #1591ff;outline:0;background:#fff;font:11px Tahoma;text-align:right}.search span{position:absolute;left:11px;top:5px;color:#999;font-size:27px}.table-box{padding:14px 16px 0;border-radius:8px;background:#fff;overflow:auto}table{width:100%;min-width:850px;border-collapse:collapse;font-size:10px;text-align:right}th{height:33px;padding:0 11px;background:#eff5e8;color:#444;white-space:nowrap}td{height:33px;padding:0 11px;border-bottom:1px solid #f0f0f0;white-space:nowrap}.status{display:inline-block;min-width:62px;padding:5px 12px;border-radius:14px;text-align:center}.green{background:#e5f2dc;color:#5d9b2d}.gray{background:#e8ebef;color:#72777c}.orange{background:#ffe7d1;color:#ec8b43}.details{padding:4px 10px;border:1px solid #d7e5d0;border-radius:4px;background:#fff;color:#60933d;font:10px Tahoma}.pagination{display:flex;align-items:center;gap:16px;height:55px;color:#333;font-size:10px}.pagination button{border:0;background:transparent}.pagination .current{width:23px;height:23px;border:1px solid #65a8ff;border-radius:4px;color:#1682ff}.pagination select{margin-right:auto;width:49px;height:27px;border:1px solid #eee;color:#444;font-size:10px}
@media(max-width:700px){.subscriptions{display:block}.sidebar{width:100%;height:auto}.brand{height:58px}nav{display:none}.content{padding:8px 16px}.stats{grid-template-columns:1fr}.create-btn{position:static;margin-top:10px}.topbar{height:130px}}
</style>
<style scoped>
.create-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  height: 36px;
  padding: 0 16px;
  font-size: 13px;
  line-height: 1;
  text-align: center;
}
.create-btn b {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  line-height: 1;
}
.table-box {
  display: flex;
  flex-direction: column;
  min-height: 450px;
}
.pagination { margin-top: auto; }
.search { min-width: 180px; }
@media (max-width: 900px) {
  .filters { height: auto; min-height: 61px; flex-wrap: wrap; padding: 12px 0; }
  .search { flex-basis: 100%; }
}
</style>
