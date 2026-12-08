<template>
  <dialog ref="dialog" dir="rtl" aria-labelledby="area-title" @cancel="cancel"><form @submit.prevent="save"><div class="body"><h2 id="area-title">إضافة منطقة جديدة</h2><fieldset><legend>المدينة</legend><div class="choices"><label v-for="city in deliveryCities" :key="city" :class="{selected:form.city===city}"><input v-model="form.city" type="radio" name="city" :value="city" :disabled="saving"/>{{ city }}</label></div></fieldset><label class="region">المنطقة<input v-model="form.region" required maxlength="120" placeholder="مثال: حي النرجس" :disabled="saving"/></label><p v-if="error" role="alert" class="error">{{ error }}</p></div><footer><button class="primary" :disabled="saving">{{ saving?'جارٍ الحفظ...':'حفظ' }}</button><button type="button" :disabled="saving" @click="emit('close')">إلغاء</button></footer></form></dialog>
</template>
<script setup>
import {onMounted,reactive,ref} from 'vue'
import {deliveryCities,createDeliveryArea} from '@/services/deliveryAreas'
const emit=defineEmits(['close','saved'])
const dialog=ref(null),saving=ref(false),error=ref('')
const form=reactive({city:'الرياض',region:''})
onMounted(()=>dialog.value.showModal())
function cancel(event){event.preventDefault();if(!saving.value)emit('close')}
async function save(){if(saving.value)return;saving.value=true;error.value='';try{emit('saved',await createDeliveryArea({...form}))}catch(e){error.value=e.response?.data?.message||e.message||'تعذر حفظ المنطقة'}finally{saving.value=false}}
</script>
<style scoped>
dialog{margin:auto;width:700px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;padding:0;border:0;border-radius:12px;background:white;color:#272e26;font-family:Tahoma,Arial,sans-serif}dialog::backdrop{background:#000b}.body{padding:28px 30px 45px}h2{font-size:25px;font-weight:700;margin:0 0 28px}fieldset{border:0;padding:0;margin:0 0 24px}legend,.region{font-size:19px}legend{margin-bottom:14px}.choices{display:flex;gap:16px}.choices label{position:relative;display:flex;align-items:center;justify-content:center;flex:1;min-height:50px;padding:8px;border:1px solid #d5d5d7;border-radius:8px;color:#999;font-size:14px}.choices .selected{flex:2;background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #4b801e;outline-offset:3px}.region{display:block}.region input{display:block;width:100%;height:48px;padding:0 16px;margin-top:14px;border:1px solid #d5d5d7;border-radius:6px;font:14px Tahoma}footer{display:flex;gap:24px;background:#f7f9f5;padding:22px 30px}footer button{display:inline-flex;align-items:center;justify-content:center;width:185px;height:50px;border:1px solid #599425;border-radius:5px;color:#4b801e;background:white;font:bold 14px Tahoma}.primary{background:#4b801e!important;color:white!important}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:500px){.body{padding:22px}.choices{gap:8px;flex-wrap:wrap}.choices label,.choices .selected{flex:1 0 25%}h2{font-size:22px}footer{padding:20px}}
</style>
