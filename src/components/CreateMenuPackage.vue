<template>
  <dialog ref="dialog" dir="rtl" aria-labelledby="package-title" @cancel="cancel">
    <form @submit.prevent="save"><h2 id="package-title">إضافة باقة جديدة</h2>
      <label class="meals">اسم الباقة<input v-model.trim="form.plan" required maxlength="120" placeholder="أدخل اسم الباقة" :disabled="saving" /></label>
      <template v-for="field in fields" :key="field.key">
        <fieldset><legend>{{ field.label }}</legend><div class="choices"><label v-for="value in packageOptions[field.key]" :key="value" :class="{selected:form[field.key]===value}"><input v-model="form[field.key]" type="radio" :name="field.key" :value="value" :disabled="saving" />{{ value }}</label></div></fieldset>
        <label v-if="field.key==='size'" class="meals">الوجبات اليومية<input v-model="form.dailyMeals" type="number" min="1" step="1" required placeholder="أدخل عدد الوجبات" :disabled="saving" /></label>
      </template>
      <fieldset><legend>مميز</legend><div class="choices"><label v-for="choice in [{value:true,label:'نعم'},{value:false,label:'لا'}]" :key="String(choice.value)" :class="{selected:form.featured===choice.value}"><input v-model="form.featured" type="radio" name="featured" :value="choice.value" :disabled="saving" />{{ choice.label }}</label></div></fieldset>
      <p v-if="error" role="alert" class="error">{{ error }}</p>
      <footer><button class="primary" :disabled="saving">{{ saving ? 'جارٍ الحفظ...' : 'حفظ' }}</button><button type="button" :disabled="saving" @click="emit('close')">إلغاء</button></footer>
    </form>
  </dialog>
</template>
<script setup>
import {onMounted,reactive,ref} from 'vue'
import {packageOptions,createMenuPackage} from '@/services/menuPackages'
const emit=defineEmits(['close','saved'])
const dialog=ref(null),saving=ref(false),error=ref('')
const fields=[{key:'subscriptionType',label:'نوع الاشتراك'},{key:'size',label:'الحجم'},{key:'gender',label:'الجنس'}]
const form=reactive({plan:'',subscriptionType:'مجدول',size:'وسط',dailyMeals:'',gender:'نساء',featured:false})
onMounted(()=>dialog.value.showModal())
function cancel(event){event.preventDefault();if(!saving.value)emit('close')}
async function save(){if(saving.value)return;saving.value=true;error.value='';try{emit('saved',await createMenuPackage({...form}))}catch(e){error.value=e.response?.data?.message||e.message||'تعذر حفظ الباقة'}finally{saving.value=false}}
</script>
<style scoped>
dialog{margin:auto;width:645px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;border:0;border-radius:11px;padding:26px;background:white;color:#272e26;font-family:Tahoma,Arial,sans-serif}dialog::backdrop{background:#000b}h2{font-size:22px;font-weight:700;margin:0 0 25px}fieldset{padding:0;border:0;margin:0 0 15px;min-width:0}legend,.meals{font-size:16px}legend{margin-bottom:11px}.choices{display:flex;gap:14px}.choices label{position:relative;display:flex;align-items:center;justify-content:center;flex:1;min-height:43px;padding:8px;border:1px solid #d5d5d7;border-radius:7px;color:#94949b;font-size:12px;text-align:center}.plans label{font-size:11px;padding:8px 5px}.choices .selected{background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #4b801e;outline-offset:3px}.meals{display:block;margin-bottom:15px}.meals input{display:block;width:100%;height:42px;border:1px solid #d5d5d7;border-radius:6px;padding:0 14px;font:12px Tahoma;margin-top:11px}footer{display:flex;gap:20px;margin-top:34px}footer button{display:inline-flex;align-items:center;justify-content:center;width:160px;height:44px;border:1px solid #599425;border-radius:5px;color:#4b801e;background:white;font:bold 12px Tahoma}.primary{background:#4b801e!important;color:white!important}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:500px){dialog{padding:20px}.choices{gap:8px}.plans{flex-wrap:wrap}.plans label{flex:1 0 28%}}
</style>
