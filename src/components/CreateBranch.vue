<template>
  <dialog ref="dialog" dir="rtl" aria-labelledby="branch-title" @cancel="cancel"><form @submit.prevent="save"><div class="body"><h2 id="branch-title">إضافة فرع جديد</h2>
    <fieldset><legend>المدينة</legend><div class="choices cities"><label v-for="city in branchCities" :key="city" :class="{selected:form.city===city}"><input v-model="form.city" type="radio" name="city" :value="city" :disabled="saving"/>{{ city }}</label></div></fieldset>
    <label class="field">الاسم<input v-model="form.name" required maxlength="120" placeholder="مثال: فرع الرياض 1" :disabled="saving"/></label>
    <fieldset><legend>النوع</legend><div class="choices"><label v-for="type in branchTypes" :key="type" :class="{selected:form.type===type}"><input v-model="form.type" type="radio" name="type" :value="type" :disabled="saving"/>{{ type }}</label></div></fieldset>
    <label class="field">وقت الخدمة<input v-model="form.serviceHours" required maxlength="100" placeholder="مثال: 8 ص - 10 م" :disabled="saving"/></label>
    <fieldset><legend>نشط</legend><div class="choices"><label v-for="choice in [{value:true,label:'نعم'},{value:false,label:'لا'}]" :key="String(choice.value)" :class="{selected:form.active===choice.value}"><input v-model="form.active" type="radio" name="active" :value="choice.value" :disabled="saving"/>{{ choice.label }}</label></div></fieldset>
    <p v-if="error" role="alert" class="error">{{ error }}</p></div><footer><button class="primary" :disabled="saving">{{ saving?'جارٍ الحفظ...':'حفظ' }}</button><button type="button" :disabled="saving" @click="emit('close')">إلغاء</button></footer>
  </form></dialog>
</template>
<script setup>
import {onMounted,reactive,ref} from 'vue'
import {branchCities,branchTypes,createBranch} from '@/services/branches'
const emit=defineEmits(['close','saved'])
const dialog=ref(null),saving=ref(false),error=ref('')
const form=reactive({city:'مكة',name:'',type:'توصيل',serviceHours:'',active:false})
onMounted(()=>dialog.value.showModal())
function cancel(event){event.preventDefault();if(!saving.value)emit('close')}
async function save(){if(saving.value)return;saving.value=true;error.value='';try{emit('saved',await createBranch({...form}))}catch(e){error.value=e.response?.data?.message||e.message||'تعذر حفظ الفرع'}finally{saving.value=false}}
</script>
<style scoped>
dialog{margin:auto;width:690px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;padding:0;border:0;border-radius:12px;background:white;color:#272e26;font-family:Tahoma,Arial,sans-serif}dialog::backdrop{background:#000b}.body{padding:28px 30px 32px}h2{font-size:24px;font-weight:700;margin:0 0 28px}fieldset{border:0;padding:0;margin:0 0 18px}legend,.field{font-size:18px}legend{margin-bottom:13px}.choices{display:flex;gap:16px}.choices label{position:relative;display:flex;align-items:center;justify-content:center;flex:1;min-height:48px;padding:8px;border:1px solid #d5d5d7;border-radius:8px;color:#999;font-size:13px}.choices .selected{background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #4b801e;outline-offset:3px}.field{display:block;margin-bottom:18px}.field input{display:block;width:100%;height:46px;padding:0 15px;margin-top:12px;border:1px solid #d5d5d7;border-radius:6px;font:13px Tahoma}footer{display:flex;gap:24px;background:#f7f9f5;padding:22px 30px}footer button{display:inline-flex;align-items:center;justify-content:center;width:185px;height:48px;border:1px solid #599425;border-radius:5px;color:#4b801e;background:white;font:bold 14px Tahoma}.primary{background:#4b801e!important;color:white!important}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:500px){.body{padding:22px}.choices{gap:8px}.cities{flex-wrap:wrap}.cities label{flex:1 0 25%}h2{font-size:22px}footer{padding:20px}}
</style>
