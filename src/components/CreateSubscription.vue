<template>
  <dialog ref="dialog" class="subscription-dialog" dir="rtl" aria-labelledby="create-title" @cancel="cancel" @click="backdrop">
    <form @submit.prevent="save">
      <h2 id="create-title">إنشاء اشتراك جديد</h2>
      <template v-for="field in fields" :key="field.key">
        <fieldset>
          <legend>{{ field.label }}</legend>
          <div class="choices">
            <label v-for="value in field.key === 'plan' ? plans : options[field.key]" :key="value" :class="{ chosen: form[field.key] === value }">
              <input v-model="form[field.key]" type="radio" :name="field.key" :value="value" :disabled="saving" />{{ value }}
            </label>
          </div>
          <p v-if="field.key === 'plan' && loadingPlans" role="status">جارٍ تحميل الباقات...</p>
          <p v-if="field.key === 'plan' && !loadingPlans && !plans.length">لا توجد باقات متاحة. أضف باقة أولًا.</p>
        </fieldset>
        <label v-if="field.key === 'plan'" class="customer">العميل
          <input v-model="form.customer" required maxlength="120" placeholder="أدخل اسم العميل" :disabled="saving" />
        </label>
      </template>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <footer><button class="save" :disabled="saving || loadingPlans || !form.plan">{{ saving ? 'جارٍ الحفظ...' : 'حفظ' }}</button><button type="button" :disabled="saving" @click="close">إلغاء</button></footer>
    </form>
  </dialog>
</template>
<script setup>
import { onMounted, reactive, ref } from 'vue'
import { options, createSubscription } from '@/services/subscriptions'
import { listMenuPackages } from '@/services/menuPackages'
const emit = defineEmits(['close', 'saved'])
const dialog = ref(null)
const saving = ref(false)
const error = ref('')
const plans = ref([])
const loadingPlans = ref(true)
const fields = [{key:'plan',label:'الباقة'},{key:'city',label:'المدينة'},{key:'service',label:'الخدمة'},{key:'coupon',label:'القسيمة'},{key:'status',label:'الحالة'}]
const form = reactive({customer:'',plan:'',city:options.city[0],service:options.service[0],coupon:options.coupon[0],status:options.status[0]})
onMounted(async () => {
  dialog.value.showModal()
  try {
    const packages = await listMenuPackages()
    plans.value = [...new Set(packages.map(item => item.plan))]
    form.plan = plans.value[0] || ''
  } catch {
    error.value = 'تعذر تحميل الباقات'
  } finally {
    loadingPlans.value = false
  }
})
function close() { if (!saving.value) emit('close') }
function cancel(event) { event.preventDefault(); close() }
function backdrop(event) { if (event.target === dialog.value) { const r = dialog.value.getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close() } }
async function save() {
  if (saving.value) return
  saving.value = true; error.value = ''
  try { emit('saved', await createSubscription({...form})) }
  catch (e) { error.value = e.response?.data?.message || e.message || 'تعذر الحفظ، حاول مرة أخرى' }
  finally { saving.value = false }
}
</script>
<style scoped>
.subscription-dialog{margin:auto;width:645px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;border:0;border-radius:11px;padding:26px;color:#252a24;background:white;font-family:Tahoma,Arial,sans-serif}.subscription-dialog::backdrop{background:#000b}h2{font-size:21px;margin:0 0 24px;font-weight:700}fieldset{border:0;padding:0;margin:0 0 14px;min-width:0}legend,.customer{font-size:16px;margin-bottom:10px}.choices{display:flex;gap:14px;flex-wrap:wrap}.choices label{position:relative;display:flex;align-items:center;justify-content:center;min-width:88px;flex:0 1 auto;min-height:43px;padding:0 20px;border:1px solid #d6d6d8;border-radius:8px;font-size:11px;color:#919198;cursor:pointer}.choices label.chosen{background:#599425;color:white;border-color:#599425}.choices input{position:absolute;opacity:0;width:1px;height:1px}.choices label:focus-within{outline:2px solid #327912;outline-offset:3px}.customer{display:block}.customer input{display:block;box-sizing:border-box;width:100%;margin:10px 0 14px;height:42px;padding:0 14px;border:1px solid #d6d6d8;border-radius:6px;font:12px Tahoma}footer{display:flex;gap:20px;margin-top:34px}footer button{width:160px;height:44px;border:1px solid #599425;border-radius:5px;color:#4c811e;background:white;font: bold 12px Tahoma;cursor:pointer}footer .save{color:white;background:#4c811e}button:disabled{opacity:.6;cursor:wait}.error{color:#b42318;font-size:13px}@media(max-width:600px){.subscription-dialog{padding:20px}.choices{gap:8px}.choices label{padding:0 12px;min-width:70px}h2{font-size:19px}}
</style>
