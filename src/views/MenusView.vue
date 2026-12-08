<template>
  <main class="menus" dir="rtl"><AppSidebar /><section class="content">
    <header><div><p>المنيو ‹ المنيو (القائمة)</p><h1>المنيو</h1></div><button class="primary" @click="creating=true">منيو جديد <span aria-hidden="true">＋</span></button></header>
    <div class="stats"><article v-for="stat in stats" :key="stat.label"><span>{{ stat.label }}</span><strong>{{ loading ? '—' : stat.value }}</strong></article></div>
    <div class="filters"><input v-model="query" type="search" placeholder="ابحث في هذه الصفحة..." aria-label="بحث في المنيو" /><div class="tabs"><button v-for="status in ['الكل','منشور','مسودة']" :key="status" :class="{selected:filter===status}" @click="filter=status">{{ status }}</button></div></div>
    <p v-if="error" role="alert">{{ error }} <button @click="load">إعادة المحاولة</button></p>
    <div class="table-card" :aria-busy="loading"><table><thead><tr><th v-for="heading in ['الاسم','المطعم','الحالة','تاريخ البداية','أيام التوقف','إجراءات']" :key="heading">{{ heading }}</th></tr></thead><tbody>
      <tr v-if="loading"><td colspan="6" class="empty">جارٍ تحميل القوائم...</td></tr><tr v-else-if="!filtered.length"><td colspan="6" class="empty">لا توجد قوائم مطابقة</td></tr>
      <tr v-for="row in visible" :key="row.id"><td>{{ row.name }}</td><td>{{ row.restaurant }}</td><td><span class="badge" :class="{draft:row.status==='مسودة'}">{{ row.status }}</span></td><td>{{ row.startDate }}</td><td>{{ row.stopDays.join(' و ') || '-' }}</td><td><button class="details" @click="showDetail(row.id)">تفاصيل</button></td></tr>
    </tbody></table><footer><span>{{ filtered.length ? `عرض من ${(page-1)*size+1} إلى ${Math.min(page*size,filtered.length)} من أصل ${filtered.length} سجل` : '0 سجل' }}</span><label>عرض <select v-model.number="size"><option :value="10">10</option><option :value="20">20</option><option :value="50">50</option></select></label><nav aria-label="صفحات المنيو"><button :disabled="page===1" aria-label="الصفحة السابقة" @click="page--">‹</button><button v-for="n in pages" :key="n" :class="{current:page===n}" @click="page=n">{{ n }}</button><button :disabled="page===pages" aria-label="الصفحة التالية" @click="page++">›</button></nav></footer></div>
    <p role="status" class="success">{{ success }}</p>
    <CreateProduct v-if="creating" menu-mode @close="creating=false" @saved="saved" />
    <dialog ref="dialog" aria-labelledby="menu-detail"><h2 id="menu-detail">تفاصيل المنيو</h2><p v-if="detailLoading" role="status">جارٍ التحميل...</p><p v-else-if="detailError" role="alert">{{ detailError }}</p><dl v-else-if="detail"><template v-for="(label,key) in labels" :key="key"><dt>{{ label }}</dt><dd>{{ key==='stopDays' ? detail.stopDays.join(' و ') || '-' : detail[key] || '-' }}</dd></template></dl><button class="primary" @click="dialog.close()">إغلاق</button></dialog>
  </section></main>
</template>
<script setup>
import {computed,onMounted,ref,watch} from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import CreateProduct from '@/components/CreateProduct.vue'
import {listMenus,getMenu} from '@/services/menus'
const rows=ref([]),query=ref(''),filter=ref('الكل'),page=ref(1),size=ref(10),loading=ref(true),error=ref(''),creating=ref(false),success=ref('')
const dialog=ref(null),detail=ref(null),detailLoading=ref(false),detailError=ref('')
let requestId=0
const labels={name:'الاسم',restaurant:'المطعم',status:'الحالة',startDate:'تاريخ البداية',stopDays:'أيام التوقف',category:'التصنيف',price:'السعر (ر.س)',discount:'الخصم (%)',allergens:'مسببات الحساسية'}
const count=status=>status==='الكل'?rows.value.length:rows.value.filter(r=>r.status===status).length
const stats=computed(()=>[{label:'إجمالي السجلات',value:count('الكل')},{label:'منشور',value:count('منشور')},{label:'مسودة',value:count('مسودة')}])
const filtered=computed(()=>rows.value)
const pages=computed(()=>Math.max(1,Math.ceil(filtered.value.length/size.value)))
const visible=computed(()=>loading.value?[]:filtered.value.slice((page.value-1)*size.value,page.value*size.value))
watch([query,filter],()=>{page.value=1;load()})
watch(size,()=>{page.value=1})
async function load(){loading.value=true;error.value='';try{rows.value=await listMenus({search:query.value,status:filter.value})}catch{error.value='تعذر تحميل القوائم'}finally{loading.value=false}}
function saved(row){rows.value.unshift(row);creating.value=false;query.value='';filter.value='الكل';page.value=1;success.value='تمت إضافة القائمة بنجاح'}
async function showDetail(id){const request=++requestId;detail.value=null;detailError.value='';detailLoading.value=true;dialog.value.showModal();try{const result=await getMenu(id);if(request===requestId)detail.value=result}catch{if(request===requestId)detailError.value='تعذر تحميل التفاصيل'}finally{if(request===requestId)detailLoading.value=false}}
onMounted(load)
</script>
<style scoped>
.menus{display:flex;min-height:100vh;background:#f7f9f5;color:#333;font-family:Tahoma,Arial,sans-serif}.content{flex:1;min-width:0;padding:28px 30px}header{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px}header p{font-size:11px;color:#999;margin:0 0 12px}h1{font-size:23px;margin:0;color:#111}button,input,select{font:inherit}.primary{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#4b801e;border:0;border-radius:4px;color:white;min-height:36px;padding:0 16px;font-size:13px}button:disabled{opacity:.4;cursor:default}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.stats article{background:white;border-radius:6px;min-height:124px;padding:22px}.stats span{font-size:11px;color:#999}.stats strong{display:block;font-size:40px;color:#000;margin-top:12px}.filters{display:flex;gap:24px;margin:14px 0 20px;align-items:center}.filters input{flex:1;min-width:140px;height:44px;background:white;border:1px solid transparent;border-radius:6px;padding:0 16px;font-size:11px}.tabs{display:flex;gap:7px}.tabs button{border:1px solid #e8e8e8;border-radius:24px;background:white;padding:12px 22px;font-size:11px;white-space:nowrap}.tabs .selected{background:#4b801e;color:white;border-color:#4b801e}.table-card{background:white;border-radius:7px;padding:20px;overflow:auto}table{width:100%;min-width:750px;border-collapse:collapse;text-align:right;font-size:11px}th{padding:14px 12px;background:#f0f5e9;font-weight:600}td{padding:8px 12px;border-bottom:1px solid #f4f4f4}.badge{display:inline-flex;align-items:center;justify-content:center;min-width:78px;padding:6px 16px;border-radius:20px;color:#73964b;background:#e7f2db;font-size:10px}.badge.draft{background:#ffe9d6;color:#c9783c}.details{display:inline-flex;align-items:center;justify-content:center;color:#6d914c;border:1px solid #d4dfcc;border-radius:5px;background:white;padding:5px 13px;font-size:11px}.empty{text-align:center;padding:40px}footer{display:flex;align-items:center;gap:24px;margin-top:20px;font-size:10px;color:#aaa}footer label{margin:auto}select{padding:9px;border:1px solid #eee;border-radius:8px;background:white;margin-right:10px}nav{display:flex;gap:5px}nav button{padding:7px 10px;background:white;border:1px solid transparent;border-radius:5px}nav .current{border-color:#8cbaff;color:#1682ff}.success{font-size:12px;color:#4b801e}dialog{margin:auto;border:0;border-radius:12px;padding:26px;width:480px;max-width:90vw;max-height:85vh;overflow:auto}dialog::backdrop{background:#0009}dialog h2{font-size:21px}dl{display:grid;grid-template-columns:1fr 2fr;gap:18px;margin:26px 0;font-size:14px}dt{color:#888}dd{margin:0;overflow-wrap:anywhere}@media(max-width:850px){.content{padding:20px 14px}.filters{flex-wrap:wrap}.filters input{flex-basis:100%}.stats{gap:10px}.stats article{padding:14px}.stats strong{font-size:30px}footer{flex-wrap:wrap;gap:12px}}
</style>
