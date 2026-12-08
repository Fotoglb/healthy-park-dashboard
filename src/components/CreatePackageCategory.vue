<template>
  <dialog ref="dialog" dir="rtl" aria-labelledby="category-title" @cancel="cancel">
    <form @submit.prevent="save"><h2 id="category-title">إضافة تصنيف جديد</h2>
      <fieldset v-for="field in fields" :key="field.key"><legend>{{ field.label }}</legend><div class="choices"><label v-for="value in categoryOptions[field.key]" :key="value" :class="{selected:form[field.key]===value}"><input v-model="form[field.key]" type="radio" :name="field.key" :value="value" :disabled="saving" />{{ value }}</label></div></fieldset>
      <label class="order">الترتيب<input v-model="form.order" type="number" min="1" step="1" required placeholder="أدخل الترتيب" :disabled="saving" /></label>
      <p v-if="error" role="alert" class="error">{{ error }}</p>
      <footer><button class="primary" :disabled="saving">{{ saving ? 'جارٍ الحفظ...' : 'حفظ' }}</button><button type="button" :disabled="saving" @click="emit('close')">إلغاء</button></footer>
    </form>
  </dialog>
</template>
<script setup>
import {onMounted, reactive, ref} from 'vue'
import {categoryOptions, createPackageCategory} from '@/services/packageCategories'
const emit=defineEmits(['close','saved'])
const dialog=ref(null),saving=ref(false),error=ref('')
const fields=[{key:'category',label:'التصنيف'},{key:'type',label:'النوع'},{key:'company',label:'الشركة'}]
const form=reactive({category:'وجبة رئيسية',type:'مجدول',company:'-',order:''})
onMounted(()=>dialog.value.showModal())
function cancel(event){event.preventDefault();if(!saving.value)emit('close')}
async function save(){if(saving.value)return;saving.value=true;error.value='';try{emit('saved',await createPackageCategory({...form}))}catch(e){error.value=e.response?.data?.message||e.message||'تعذر حفظ التصنيف'}finally{saving.value=false}}
</script>
<style scoped>
dialog{margin:auto;width:755px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;border:0;border-radius:12px;padding:30px;background:white;color:#272e26;font-family:Tahoma,Arial,sans-serif}dialog::backdrop{background:#000b}h2{font-size:24px;font-weight:700;margin:0 0 28px}fieldset{padding:0;border:0;margin:0 0 19px;min-width:0}legend,.order{font-size:19px}legend{margin-bottom:14px}.choices{display:flex;gap:16px}.choices label{position:relative;display:flex;align-items:center;justify-content:center;flex:1;min-height:50px;padding:8px;border:1px solid #d5d5d7;border-radius:8px;color:#94949b;font-size:14px;text-align:center}.choices .selected{background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #4b801e;outline-offset:3px}.order{display:block}.order input{display:block;width:100%;height:48px;border:1px solid #d5d5d7;border-radius:6px;padding:0 15px;font:14px Tahoma;margin-top:14px}footer{display:flex;gap:24px;margin-top:40px}footer button{display:inline-flex;align-items:center;justify-content:center;width:185px;height:50px;border:1px solid #599425;border-radius:5px;color:#4b801e;background:white;font:bold 14px Tahoma}.primary{background:#4b801e!important;color:white!important}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:500px){dialog{padding:20px}h2{font-size:21px}.choices{gap:8px}.choices label{font-size:12px}legend,.order{font-size:16px}}
</style>
