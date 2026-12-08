<template>
  <dialog ref="dialog" dir="rtl" aria-labelledby="product-title" @cancel="cancel">
    <form @submit.prevent="save">
      <h2 id="product-title">{{ menuMode ? 'إضافة منيو (قائمة) جديد' : 'إضافة منتج جديد' }}</h2>
      <label>الاسم<input v-model="form.name" required maxlength="120" placeholder="أدخل اسم المنتج" :disabled="saving" /></label>
      <fieldset><legend>التصنيف</legend><div class="choices"><label v-for="category in categories" :key="category" :class="{selected:form.category === category}"><input v-model="form.category" type="radio" name="category" :value="category" :disabled="saving" />{{ category }}</label></div></fieldset>
      <label>السعر<input v-model="form.price" type="number" min="0" step="0.01" required placeholder="أدخل سعر المنتج" :disabled="saving" /></label>
      <label>الخصم<input v-model="form.discount" type="number" min="0" max="100" step="0.01" required placeholder="أدخل نسبة الخصم" :disabled="saving" /></label>
      <label>مسببات الحساسية<input v-model="form.allergens" maxlength="250" placeholder="أدخل مسببات الحساسية" :disabled="saving" /></label>
      <fieldset><legend>نشط</legend><div class="choices"><label v-for="choice in [{value:true,label:'نعم'},{value:false,label:'لا'}]" :key="String(choice.value)" :class="{selected:form.active === choice.value}"><input v-model="form.active" type="radio" name="active" :value="choice.value" :disabled="saving" />{{ choice.label }}</label></div></fieldset>
      <details v-if="menuMode" class="schedule">
        <summary>بيانات القائمة والجدول الزمني</summary>
        <label>المطعم<input v-model="form.restaurant" maxlength="120" :disabled="saving" /></label>
        <label>تاريخ البداية<input v-model="form.startDate" type="date" :disabled="saving" /></label>
        <fieldset><legend>أيام التوقف</legend><div class="days"><label v-for="day in weekdays" :key="day"><input v-model="form.stopDays" type="checkbox" :value="day" :disabled="saving" /> {{ day }}</label></div></fieldset>
        <p>نشط: نعم = منشور، لا = مسودة.</p>
      </details>
      <p v-if="error" role="alert" class="error">{{ error }}</p>
      <footer><button class="primary" :disabled="saving">{{ saving ? 'جارٍ الحفظ...' : 'حفظ' }}</button><button type="button" :disabled="saving" @click="emit('close')">إلغاء</button></footer>
    </form>
  </dialog>
</template>
<script setup>
import {onMounted, reactive, ref} from 'vue'
import {categories, createProduct} from '@/services/products'
import {createMenu, weekdays} from '@/services/menus'
const props = defineProps({menuMode:Boolean})
const emit = defineEmits(['close','saved'])
const dialog = ref(null), saving = ref(false), error = ref('')
const form = reactive({name:'',category:categories[0],price:'',discount:0,allergens:'',active:true})
if (props.menuMode) Object.assign(form,{restaurant:'هيلثي بارك',startDate:new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),stopDays:['الجمعة']})
onMounted(() => dialog.value.showModal())
function cancel(event) { event.preventDefault(); if (!saving.value) emit('close') }
async function save() {
  if (saving.value) return
  saving.value = true; error.value = ''
  try { emit('saved',await (props.menuMode ? createMenu : createProduct)({...form})) }
  catch(e) { error.value = e.response?.data?.message || e.message || 'تعذر حفظ المنتج' }
  finally { saving.value = false }
}
</script>
<style scoped>
dialog{margin:auto;width:645px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;border:0;border-radius:12px;padding:26px;background:#fff;color:#282e27;font-family:Tahoma,Arial,sans-serif}dialog::backdrop{background:#000b}h2{font-size:22px;font-weight:700;margin:0 0 25px}form>label{display:block;font-size:16px;margin-bottom:13px}form>label input{display:block;width:100%;height:42px;border:1px solid #d5d5d7;border-radius:5px;padding:0 14px;font:12px Tahoma;margin-top:10px}fieldset{padding:0;border:0;margin:0 0 15px}legend{font-size:16px;margin-bottom:11px}.choices{display:flex;gap:14px}.choices label{position:relative;display:flex;align-items:center;justify-content:center;height:43px;min-width:80px;padding:0 22px;border:1px solid #d5d5d7;border-radius:9px;color:#94949b;font-size:12px}.choices .selected{background:#599425;color:#fff;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #4b801e;outline-offset:3px}footer{display:flex;gap:20px;margin-top:35px}footer button{display:inline-flex;align-items:center;justify-content:center;width:160px;height:44px;border:1px solid #599425;border-radius:5px;color:#4b801e;background:white;font:bold 12px Tahoma}.primary{background:#4b801e!important;color:white!important}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:500px){dialog{padding:20px}.choices{gap:8px}.choices label{padding:0 12px;min-width:65px}}
</style>
<style scoped>
.schedule{margin-top:18px;font-size:13px}.schedule summary{cursor:pointer;color:#4b801e;padding:8px 0}.schedule>label{display:block;margin:12px 0}.schedule>label input{display:block;width:100%;height:42px;border:1px solid #ddd;border-radius:5px;padding:0 12px;margin-top:8px}.days{display:flex;flex-wrap:wrap;gap:12px}.schedule p{color:#888;font-size:11px}
</style>
