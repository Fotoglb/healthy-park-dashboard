<template>
  <dialog ref="dialog" dir="rtl" aria-labelledby="courier-title" @cancel="cancel"><form @submit.prevent="save"><div class="body"><h2 id="courier-title">إضافة مندوب جديد</h2>
    <label v-for="field in fields" :key="field.key">{{ field.label }}<input v-model="form[field.key]" :type="field.type" :placeholder="field.placeholder" :maxlength="field.max" required :disabled="saving" :autocomplete="field.autocomplete"/></label>
    <fieldset><legend>الصلاحية</legend><div class="choices"><label v-for="role in courierRoles" :key="role" :class="{selected:form.role===role}"><input v-model="form.role" type="radio" name="role" :value="role" :disabled="saving"/>{{ role }}</label></div></fieldset>
    <p v-if="error" role="alert" class="error">{{ error }}</p></div><footer><button class="primary" :disabled="saving">{{ saving?'جارٍ الحفظ...':'حفظ' }}</button><button type="button" :disabled="saving" @click="emit('close')">إلغاء</button></footer>
  </form></dialog>
</template>
<script setup>
import {onMounted,reactive,ref} from 'vue'
import {courierRoles,createCourier} from '@/services/couriers'
const emit=defineEmits(['close','saved'])
const dialog=ref(null),saving=ref(false),error=ref('')
const fields=[{key:'name',label:'الاسم',type:'text',placeholder:'مثال: أحمد الزهراني',max:120,autocomplete:'name'},{key:'username',label:'اسم المستخدم',type:'text',placeholder:'مثال: ahmed.z',max:50,autocomplete:'off'},{key:'phone',label:'الهاتف',type:'tel',placeholder:'مثال: 0551234501',max:16,autocomplete:'tel'},{key:'email',label:'البريد الإلكتروني',type:'email',placeholder:'مثال: client1@example.com',max:254,autocomplete:'email'}]
const form=reactive({name:'',username:'',phone:'',email:'',role:'مندوب'})
onMounted(()=>dialog.value.showModal())
function cancel(event){event.preventDefault();if(!saving.value)emit('close')}
async function save(){if(saving.value)return;saving.value=true;error.value='';try{emit('saved',await createCourier({...form}))}catch(e){error.value=e.response?.data?.message||e.message||'تعذر حفظ المندوب'}finally{saving.value=false}}
</script>
<style scoped>
dialog{margin:auto;width:700px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;padding:0;border:0;border-radius:12px;background:white;color:#272e26;font-family:Tahoma,Arial,sans-serif}dialog::backdrop{background:#000b}.body{padding:28px 30px 38px}h2{font-size:25px;font-weight:700;margin:0 0 28px}.body>label{display:block;font-size:19px;margin-bottom:18px}.body>label input{display:block;width:100%;height:48px;padding:0 16px;margin-top:12px;border:1px solid #d5d5d7;border-radius:6px;font:13px Tahoma;text-align:right}fieldset{border:0;padding:0;margin:0}legend{font-size:19px;margin-bottom:14px}.choices{display:flex;gap:16px}.choices label{position:relative;display:flex;align-items:center;justify-content:center;flex:1;min-height:50px;padding:8px;border:1px solid #d5d5d7;border-radius:8px;color:#999;font-size:14px}.choices .selected{background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #4b801e;outline-offset:3px}footer{display:flex;gap:24px;background:#f7f9f5;padding:22px 30px}footer button{display:inline-flex;align-items:center;justify-content:center;width:185px;height:50px;border:1px solid #599425;border-radius:5px;color:#4b801e;background:white;font:bold 14px Tahoma}.primary{background:#4b801e!important;color:white!important}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:500px){.body{padding:22px}h2{font-size:22px}.choices{gap:8px}.choices label{font-size:12px}footer{padding:20px}}
</style>
