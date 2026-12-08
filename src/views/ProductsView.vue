<template>
  <main class="products" dir="rtl"><AppSidebar /><section class="content">
    <header><div><p>المنيو ‹ المنتجات</p><h1>المنتجات</h1></div><button class="primary" @click="creating = true">منتج جديد <span aria-hidden="true">＋</span></button></header>
    <div class="stats"><article v-for="stat in stats" :key="stat.label"><span>{{ stat.label }}</span><strong>{{ loading ? '—' : stat.value }}</strong></article></div>
    <input v-model="query" class="search" type="search" placeholder="ابحث في هذه الصفحة..." aria-label="بحث في المنتجات" />
    <p v-if="error" role="alert">{{ error }} <button @click="load">إعادة المحاولة</button></p>
    <div class="table-card" :aria-busy="loading"><table><thead><tr><th v-for="heading in ['الاسم','التصنيف','السعر','الخصم','مسببات الحساسية','نشط','إجراءات']" :key="heading">{{ heading }}</th></tr></thead><tbody>
      <tr v-if="loading"><td colspan="7" class="empty">جارٍ تحميل المنتجات...</td></tr><tr v-else-if="!filtered.length"><td colspan="7" class="empty">لا توجد منتجات مطابقة</td></tr>
      <tr v-for="row in visible" :key="row.id"><td>{{ row.name }}</td><td>{{ row.category }}</td><td>{{ row.price }} ر.س</td><td>{{ row.discount }}%</td><td>{{ row.allergens || '-' }}</td><td>{{ row.active ? 'نعم' : 'لا' }}</td><td><button class="details" @click="showDetail(row.id)">تفاصيل</button></td></tr>
    </tbody></table><footer><span>{{ filtered.length ? `عرض من ${(page-1)*size+1} إلى ${Math.min(page*size,filtered.length)} من أصل ${filtered.length} سجل` : '0 سجل' }}</span><label>عرض <select v-model.number="size"><option :value="10">10</option><option :value="20">20</option><option :value="50">50</option></select></label><nav aria-label="صفحات المنتجات"><button :disabled="page === 1" aria-label="الصفحة السابقة" @click="page--">‹</button><button v-for="n in pages" :key="n" :class="{current:page===n}" @click="page=n">{{ n }}</button><button :disabled="page === pages" aria-label="الصفحة التالية" @click="page++">›</button></nav></footer></div>
    <p role="status" class="success">{{ success }}</p>
    <CreateProduct v-if="creating" @close="creating=false" @saved="saved" />
    <dialog ref="detailDialog" aria-labelledby="detail-title"><h2 id="detail-title">تفاصيل المنتج</h2><p v-if="detailLoading" role="status">جارٍ التحميل...</p><p v-else-if="detailError" role="alert">{{ detailError }}</p><dl v-else-if="detail"><dt>الاسم</dt><dd>{{ detail.name }}</dd><dt>التصنيف</dt><dd>{{ detail.category }}</dd><dt>السعر</dt><dd>{{ detail.price }} ر.س</dd><dt>الخصم</dt><dd>{{ detail.discount }}%</dd><dt>مسببات الحساسية</dt><dd>{{ detail.allergens || '-' }}</dd><dt>نشط</dt><dd>{{ detail.active ? 'نعم' : 'لا' }}</dd></dl><button class="primary" @click="detailDialog.close()">إغلاق</button></dialog>
  </section></main>
</template>
<script setup>
import {computed,onMounted,ref,watch} from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import CreateProduct from '@/components/CreateProduct.vue'
import {listProducts,getProduct} from '@/services/products'
const rows=ref([]),query=ref(''),page=ref(1),size=ref(10),loading=ref(true),error=ref(''),creating=ref(false),success=ref('')
const detailDialog=ref(null),detail=ref(null),detailLoading=ref(false),detailError=ref('')
let detailRequest=0
const stats=computed(()=>[{label:'إجمالي السجلات',value:rows.value.length},{label:'منتجات نشطة',value:rows.value.filter(r=>r.active).length},{label:'منتجات فيها مسببات حساسية',value:rows.value.filter(r=>r.allergens?.trim()).length},{label:'منتجات عليها خصومات',value:rows.value.filter(r=>r.discount>0).length}])
const filtered=computed(()=>rows.value)
const pages=computed(()=>Math.max(1,Math.ceil(filtered.value.length/size.value)))
const visible=computed(()=>loading.value ? [] : filtered.value.slice((page.value-1)*size.value,page.value*size.value))
watch(query,()=>{page.value=1;load()})
watch(size,()=>{page.value=1})
async function load(){loading.value=true;error.value='';try{rows.value=await listProducts({search:query.value})}catch{error.value='تعذر تحميل المنتجات'}finally{loading.value=false}}
function saved(row){rows.value.unshift(row);creating.value=false;query.value='';page.value=1;success.value='تمت إضافة المنتج بنجاح'}
async function showDetail(id){const request=++detailRequest;detail.value=null;detailError.value='';detailLoading.value=true;detailDialog.value.showModal();try{const result=await getProduct(id);if(request===detailRequest)detail.value=result}catch{if(request===detailRequest)detailError.value='تعذر تحميل تفاصيل المنتج'}finally{if(request===detailRequest)detailLoading.value=false}}
onMounted(load)
</script>
<style scoped>
.products{display:flex;min-height:100vh;background:#f7f9f5;color:#333;font-family:Tahoma,Arial,sans-serif}.content{flex:1;min-width:0;padding:28px 30px}header{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px}header p{font-size:11px;color:#999;margin:0 0 12px}h1{font-size:23px;margin:0;color:#111}button,input,select{font:inherit}.primary{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#4b801e;border:0;border-radius:4px;color:white;min-height:36px;padding:0 16px;font-size:13px}button:disabled{opacity:.4;cursor:default}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}.stats article{background:white;border-radius:6px;min-height:122px;padding:22px}.stats span{font-size:11px;color:#999}.stats strong{display:block;font-size:38px;color:#000;margin-top:12px}.search{width:100%;height:44px;background:white;border:1px solid transparent;border-radius:6px;padding:0 16px;margin:14px 0 20px;font-size:11px}.table-card{background:white;border-radius:7px;padding:20px;overflow:auto}table{width:100%;min-width:750px;border-collapse:collapse;text-align:right;font-size:11px}th{padding:14px 12px;background:#f0f5e9;font-weight:600}td{padding:9px 12px;border-bottom:1px solid #f4f4f4}.details{display:inline-flex;align-items:center;justify-content:center;color:#6d914c;border:1px solid #d4dfcc;border-radius:5px;background:white;padding:5px 13px;font-size:11px}.empty{text-align:center;padding:40px}footer{display:flex;align-items:center;gap:24px;margin-top:20px;font-size:10px;color:#aaa}footer label{margin:auto}select{padding:9px;border:1px solid #eee;border-radius:8px;background:white;margin-right:10px}nav{display:flex;gap:5px}nav button{padding:7px 10px;background:white;border:1px solid transparent;border-radius:5px}nav .current{border-color:#8cbaff;color:#1682ff}.success{font-size:12px;color:#4b801e}dialog{margin:auto;border:0;border-radius:12px;padding:26px;width:480px;max-width:90vw;max-height:85vh;overflow:auto}dialog::backdrop{background:#0009}dialog h2{font-size:21px}dl{display:grid;grid-template-columns:1fr 2fr;gap:18px;margin:26px 0;font-size:14px}dt{color:#888}dd{margin:0;overflow-wrap:anywhere}@media(max-width:900px){.stats{grid-template-columns:repeat(2,1fr)}.content{padding:20px 14px}}@media(max-width:500px){.stats{gap:10px}.stats article{padding:14px}.stats span{font-size:10px}footer{flex-wrap:wrap;gap:12px}}
</style>
