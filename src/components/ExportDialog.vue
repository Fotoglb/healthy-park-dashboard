<template>
  <div class="export-control">
    <button :class="buttonClass" @click="open">{{ label }}</button>
    <dialog ref="dialog" class="export-dialog" dir="rtl">
      <form @submit.prevent="download">
        <h2>تصدير البيانات</h2>
        <p>اختر نطاق الصفوف التي تريد تصديرها.</p>
        <label class="option"><input v-model="scope" type="radio" value="current"/> الصفحة الحالية ({{ currentRows.length }} صف)</label>
        <label class="option"><input v-model="scope" type="radio" value="all"/> جميع الصفوف المتاحة بعد التصفية ({{ rows.length }} صف)</label>
        <label class="option"><input v-model="scope" type="radio" value="range"/> صفحات محددة</label>
        <div v-if="scope==='range'" class="range">
          <label>من صفحة <input v-model.number="fromPage" type="number" min="1" :max="maxPages"/></label>
          <label>إلى صفحة <input v-model.number="toPage" type="number" min="1" :max="maxPages"/></label>
          <small>عدد الصفحات المتاحة: {{ maxPages }}</small>
        </div>
        <footer><button type="button" class="cancel" @click="dialog.close()">إلغاء</button><button class="confirm">تصدير</button></footer>
      </form>
    </dialog>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
const props = defineProps({
  rows: { type: Array, default: () => [] }, currentRows: { type: Array, default: () => [] },
  columns: { type: Object, required: true }, mapRow: { type: Function, default: null },
  filename: { type: String, required: true }, label: { type: String, default: 'تصدير الملف Excel' },
  buttonClass: { type: String, default: 'primary' }, page: { type: Number, default: 1 }, size: { type: Number, default: 10 },
})
const dialog = ref(null), scope = ref('current'), fromPage = ref(props.page), toPage = ref(props.page)
const maxPages = computed(() => Math.max(1, Math.ceil(props.rows.length / props.size)))
function open() { scope.value = 'current'; fromPage.value = props.page; toPage.value = props.page; dialog.value.showModal() }
function download() {
  const selected = scope.value === 'current' ? props.currentRows : scope.value === 'all' ? props.rows : props.rows.slice((Math.max(1, fromPage.value)-1)*props.size, Math.min(maxPages.value, toPage.value)*props.size)
  const cell = value => `"${String(value ?? '').replace(/^[=+@-]/, "'$&").replaceAll('"', '""')}"`
  const keys = Object.keys(props.columns)
  const csv = [Object.values(props.columns), ...selected.map(row => props.mapRow ? props.mapRow(row) : keys.map(key => row[key]))].map(row => row.map(cell).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = props.filename; anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000); dialog.value.close()
}
</script>

<style scoped>
.export-control{display:contents}button,input{font:inherit;cursor:pointer}.export-dialog{width:min(460px,90vw);border:0;border-radius:12px;padding:26px;color:#30342e}.export-dialog::backdrop{background:#0008}h2{margin:0 0 8px}.export-dialog p,small{color:#888;font-size:13px}.option{display:flex;align-items:center;gap:10px;padding:11px 0}.range{display:grid;gap:10px;padding:8px 28px}.range label{display:flex;align-items:center;gap:8px}.range input{width:75px;padding:7px;border:1px solid #ddd;border-radius:5px}footer{display:flex;justify-content:flex-start;gap:10px;margin-top:22px}.confirm,.cancel{padding:10px 20px;border-radius:5px;border:1px solid #4b801e}.confirm{background:#4b801e;color:white}.cancel{background:white;color:#4b801e}
</style>
