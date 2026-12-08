<template><dialog ref="dialog" dir="rtl" aria-labelledby="coupon-title" @cancel="cancel"><form @submit.prevent="save"><h2 id="coupon-title">إنشاء قسيمة جديدة</h2>
  <label>الرمز<input v-model="form.code" required maxlength="40" placeholder="أدخل رمز القسيمة"/></label>
  <fieldset><legend>النوع</legend><div class="choices"><label v-for="type in ['نسبة','ثابت']" :key="type" :class="{selected:form.type===type}"><input v-model="form.type" type="radio" name="type" :value="type"/>{{type}}</label></div></fieldset>
  <fieldset><legend>الخصم على</legend><div class="choices"><label v-for="target in ['التوصيل','الوجبات','المجموع']" :key="target" :class="{selected:form.appliesTo===target}"><input v-model="form.appliesTo" type="radio" name="target" :value="target"/>{{target}}</label></div></fieldset>
  <label>الحد الأدنى للسلة<input v-model="form.minSpend" type="number" min="0" step="0.01" required placeholder="أدخل الحد الأدنى للسلة"/></label>
  <label>حد الاستخدام<input v-model="form.usageLimit" type="number" min="1" step="1" required placeholder="أدخل الحد الأقصى للاستخدام"/></label>
  <label>تاريخ الانتهاء<input v-model="form.expiresAt" type="date" required/></label><p v-if="error" role="alert">{{error}}</p>
  <footer><button class="primary" :disabled="saving">{{saving?'جارٍ الحفظ...':'حفظ'}}</button><button type="button" @click="emit('close')">إلغاء</button></footer>
</form></dialog></template>
<script setup>
import {onMounted,reactive,ref} from 'vue'
import {createCoupon} from '@/services/marketingPages'
const emit=defineEmits(['close','saved']),dialog=ref(null),saving=ref(false),error=ref('')
const form=reactive({code:'',type:'نسبة',appliesTo:'الوجبات',minSpend:'',usageLimit:'',expiresAt:''})
onMounted(()=>dialog.value.showModal())
function cancel(e){e.preventDefault();if(!saving.value)emit('close')}
async function save(){if(saving.value)return;saving.value=true;error.value='';try{emit('saved',await createCoupon({...form}))}catch(e){error.value=e.response?.data?.message||e.message||'تعذر إنشاء القسيمة'}finally{saving.value=false}}
</script>
<style scoped>
dialog{margin:auto;width:650px;max-width:calc(100vw - 30px);max-height:calc(100dvh - 30px);overflow:auto;border:0;border-radius:10px;padding:26px;background:white;font-family:Tahoma,Arial,sans-serif;color:#222}dialog::backdrop{background:#000b}h2{font-size:22px;margin:0 0 20px}form>label{display:block;font-size:15px;margin:14px 0}form>label input{display:block;width:100%;height:42px;border:1px solid #ddd;border-radius:5px;padding:0 12px;margin-top:8px;font:12px Tahoma}fieldset{border:0;padding:0;margin:16px 0}legend{font-size:15px;margin-bottom:9px}.choices{display:flex;gap:12px}.choices label{position:relative;flex:1;min-height:42px;display:flex;align-items:center;justify-content:center;border:1px solid #ddd;border-radius:7px;color:#888}.choices .selected{background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0}footer{display:flex;gap:18px;margin-top:25px}footer button{width:150px;height:44px;border:1px solid #4b801e;border-radius:5px;background:white;color:#4b801e}.primary{background:#4b801e;color:white}p{color:#b42318}
</style>
