import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import ExportDialog from './components/ExportDialog.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
app.component('ExportDialog', ExportDialog)

// Native dialog backdrop clicks target the dialog element itself.
document.addEventListener('click', (event) => {
  if (event.target instanceof HTMLDialogElement && event.target.open) {
    event.target.close()
  }
}, true)

app.use(createPinia())
app.use(router)
app.mount('#app')
