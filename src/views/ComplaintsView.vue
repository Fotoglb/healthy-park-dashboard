<template>
  <main class="complaints" dir="rtl">
    <AppSidebar />
    <section class="content">
      <header><div><p class="crumb">إدارة الاشتراكات ‹ الشكاوى</p><h1>الشكاوى</h1></div><button class="export" @click="exportRows">تصدير الملف CSV</button></header>
      <div class="stats"><article v-for="stat in stats" :key="stat.label"><span>{{ stat.label }}</span><strong>{{ loading ? '—' : stat.value }}</strong></article></div>
      <div class="filters"><input v-model="query" type="search" placeholder="ابحث في هذه الصفحة..." aria-label="بحث في الشكاوى" /><div class="tabs"><button v-for="state in states" :key="state" :class="{ active: selected === state }" @click="selected = state">{{ state }}</button></div></div>
      <p v-if="error" role="alert">{{ error }} <button @click="load">إعادة المحاولة</button></p>
      <div class="table-card" :aria-busy="loading">
        <table><thead><tr><th v-for="label in columns" :key="label">{{ label }}</th></tr></thead><tbody>
          <tr v-if="loading"><td colspan="8" class="empty">جارٍ تحميل الشكاوى...</td></tr>
          <tr v-else-if="!filtered.length"><td colspan="8" class="empty">لا توجد شكاوى مطابقة</td></tr>
          <tr v-for="row in visible" v-else :key="row.id"><td>{{ row.id }}</td><td>{{ row.customer }}</td><td>{{ row.subscriptionId }}</td><td>{{ row.reason }}</td><td><span class="badge" :class="statusClass(row.status)">{{ row.status }}</span></td><td>{{ row.compensation }} ر.س</td><td>{{ row.processingDays }}</td><td><button class="details" @click="openDetails(row.id)">تفاصيل</button></td></tr>
        </tbody></table>
        <footer><span>{{ filtered.length ? `عرض من ${(page-1)*size+1} إلى ${Math.min(page*size, filtered.length)} من أصل ${filtered.length} سجل` : '0 سجل' }}</span><label>عرض <select v-model.number="size"><option :value="10">10</option><option :value="20">20</option><option :value="50">50</option></select></label><nav aria-label="صفحات الشكاوى"><button :disabled="page === 1" aria-label="الصفحة السابقة" @click="page--">‹</button><button v-for="n in pages" :key="n" :class="{ current: page === n }" @click="page = n">{{ n }}</button><button :disabled="page === pages" aria-label="الصفحة التالية" @click="page++">›</button></nav></footer>
      </div>
      <dialog ref="dialog" aria-labelledby="detail-title"><h2 id="detail-title">تفاصيل الشكوى</h2><p v-if="detailLoading" role="status">جارٍ التحميل...</p><p v-else-if="detailError" role="alert">{{ detailError }}</p><dl v-else-if="detail"><template v-for="(label, key) in detailLabels" :key="key"><dt>{{ label }}</dt><dd>{{ detail[key] }}</dd></template></dl><button class="export" @click="dialog.close()">إغلاق</button></dialog>
    </section>
  </main>
</template>
<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import { listComplaints, getComplaint } from '@/services/complaints'
const rows = ref([]), query = ref(''), selected = ref('الكل'), page = ref(1), size = ref(10)
const loading = ref(true), error = ref(''), dialog = ref(null), detail = ref(null), detailLoading = ref(false), detailError = ref('')
const states = ['الكل', 'مفتوحة', 'تم الحل', 'قيد المعالجة']
const columns = ['الرقم', 'العميل', 'رقم الاشتراك', 'السبب', 'الحالة', 'مبلغ التعويض', 'أيام المعالجة', 'إجراءات']
const detailLabels = {id:'الرقم', customer:'العميل', subscriptionId:'رقم الاشتراك', reason:'السبب', status:'الحالة', compensation:'التعويض (ر.س)', processingDays:'أيام المعالجة', description:'الوصف'}
const count = status => status === 'الكل' ? rows.value.length : rows.value.filter(r => r.status === status).length
const stats = computed(() => [{label:'إجمالي السجلات',value:count('الكل')},{label:'شكاوى مفتوحة',value:count('مفتوحة')},{label:'شكاوى تم حلها',value:count('تم الحل')}])
const filtered = computed(() => rows.value)
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / size.value)))
const visible = computed(() => loading.value ? [] : filtered.value.slice((page.value-1)*size.value, page.value*size.value))
watch([query, selected], () => { page.value = 1; load() })
watch(size, () => { page.value = 1 })
const statusClass = status => status === 'تم الحل' ? 'resolved' : status === 'قيد المعالجة' ? 'pending' : 'open'
async function load() { loading.value = true; error.value = ''; try { rows.value = await listComplaints({search:query.value,status:selected.value}) } catch { error.value = 'تعذر تحميل الشكاوى، حاول مجددًا' } finally { loading.value = false } }
async function openDetails(id) { detail.value = null; detailError.value = ''; detailLoading.value = true; dialog.value.showModal(); try { detail.value = await getComplaint(id) } catch { detailError.value = 'تعذر تحميل تفاصيل الشكوى' } finally { detailLoading.value = false } }
function exportRows() {
  const cell = value => '"' + String(value).replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"'
  const data = [columns.slice(0,7), ...filtered.value.map(r => [r.id,r.customer,r.subscriptionId,r.reason,r.status,r.compensation,r.processingDays])]
  const url = URL.createObjectURL(new Blob(['\uFEFF'+data.map(row => row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
  const a = document.createElement('a'); a.href = url; a.download = 'complaints.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(url),1000)
}
onMounted(load)
</script>
<style scoped>
.complaints{display:flex;min-height:100vh;background:#f7f9f5;color:#30342e;font-family:Tahoma,Arial,sans-serif}.content{flex:1;min-width:0;padding:28px 30px}header{display:flex;align-items:center;justify-content:space-between;margin-bottom:30px}.crumb{font-size:11px;color:#999;margin:0 0 12px}h1{font-size:23px;margin:0;color:#111}button,input,select{font:inherit}button{cursor:pointer}button:disabled{opacity:.45;cursor:default}.export{background:#4b801e;border:0;border-radius:4px;color:#fff;padding:12px 20px;font-size:11px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.stats article{background:#fff;border-radius:5px;padding:24px;height:124px;box-sizing:border-box}.stats span{font-size:11px;color:#999}.stats strong{display:block;font-size:40px;color:#000;margin-top:12px}.filters{display:flex;gap:24px;align-items:center;margin:14px 0 24px}.filters input{flex:1;min-width:120px;background:white;border:1px solid transparent;border-radius:4px;padding:16px;font-size:11px}.tabs{display:flex;gap:7px;flex-wrap:wrap}.tabs button{background:#fff;border:1px solid #e7e9e5;border-radius:25px;padding:12px 17px;font-size:11px}.tabs .active{color:white;background:#4b801e;border-color:#4b801e}.table-card{padding:20px;background:white;border-radius:7px;overflow:auto}table{border-collapse:collapse;width:100%;min-width:790px;font-size:11px;text-align:right}th{background:#f0f5e9;padding:16px 12px;font-weight:600}td{padding:9px 12px;border-bottom:1px solid #f5f5f5}.badge{display:inline-block;padding:7px 17px;border-radius:20px;min-width:86px;text-align:center;font-size:10px}.resolved{color:#649538;background:#e7f2db}.pending{color:#ce7c35;background:#ffead9}.open{color:#688099;background:#edf2f7}.details{background:white;color:#71944d;border:1px solid #d5decf;border-radius:5px;padding:5px 13px;font-size:11px}footer{display:flex;align-items:center;gap:25px;padding-top:22px;color:#9b9da1;font-size:10px}footer label{margin:auto}select{padding:10px;border:1px solid #eee;border-radius:8px;background:white;margin-right:12px}nav{display:flex;gap:8px}nav button{background:white;border:1px solid transparent;border-radius:5px;padding:7px 10px}.current{border-color:#91bdff!important;color:#1682ff}.empty{text-align:center;padding:40px}dialog{margin:auto;border:0;border-radius:12px;padding:28px;width:480px;max-width:90vw;max-height:85vh;overflow:auto}dialog::backdrop{background:#0008}dialog h2{font-size:21px}dl{display:grid;grid-template-columns:1fr 2fr;gap:16px;font-size:14px;margin:25px 0}dd{margin:0}dt{color:#888}@media(max-width:850px){.content{padding:20px 14px}.filters{flex-wrap:wrap}.filters input{flex-basis:100%}.stats{gap:10px}.stats article{padding:15px}.stats strong{font-size:30px}footer{gap:12px;flex-wrap:wrap}}
</style>
