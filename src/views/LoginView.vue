<template>
  <main class="login-page" dir="rtl">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-content">
        <h1 id="login-title">سجل دخولك للمتابعة!</h1>
        <form class="login-form" @submit.prevent="submitLogin">
          <div class="field-group">
            <label for="email">البريد الإلكتروني <span>*</span></label>
            <div class="input-wrap">
              <input id="email" v-model="email" type="email" autocomplete="email" placeholder="أدخل بريدك الإلكتروني" required />
              <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4.5 7 6.2 5.05a2 2 0 0 0 2.6 0L19.5 7" /></svg>
            </div>
          </div>
          <div class="field-group password-group">
            <label for="password">كلمة المرور <span>*</span></label>
            <div class="input-wrap">
              <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" placeholder="أدخل كلمة المرور" required />
              <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M9 15h.01M12 15h.01M15 15h.01" stroke-linecap="round" stroke-width="2" /></svg>
              <button class="password-toggle" type="button" aria-label="إظهار كلمة المرور" @click="showPassword = !showPassword"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c5.2 0 8.6 4.7 9.7 7a13.6 13.6 0 0 1-3.1 4.2M6.2 6.2C4.2 7.6 2.9 9.5 2.3 12c.8 1.8 2.3 4 4.8 5.5A9.7 9.7 0 0 0 12 19c1 0 1.9-.1 2.8-.4" /></svg></button>
            </div>
          </div>
          <label class="remember-row"><input v-model="rememberMe" type="checkbox" /><span>تذكرني</span></label>
          <button class="submit-button" type="submit">تسجيل الدخول</button>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/services/auth'

const router = useRouter()
const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)

async function submitLogin() {
  try {
    await login({ email: email.value, password: password.value, rememberMe: rememberMe.value })
    router.push('/')
  } catch (error) {
    window.alert(error.response?.data?.message || 'تعذر تسجيل الدخول')
  }
}
</script>

<style scoped>
.login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: #f7f9f5; color: #1e1e1e; font-family: Tahoma, Arial, sans-serif; }
.login-card { width: min(100%, 666px); min-height: 495px; display: flex; justify-content: center; border-radius: 19px; background: #fff; }
.login-content { width: min(100%, 551px); padding: 55px 0 57px; }
h1 { margin: 0 0 46px; color: #171717; font-size: 22px; font-weight: 400; line-height: 1.45; text-align: right; }
.login-form { display: flex; flex-direction: column; }
.field-group label { display: block; margin-bottom: 8px; color: #4a4a4a; font-size: 13px; font-weight: 700; line-height: 1.2; }
.field-group label span { color: #ef4b4b; }
.input-wrap { position: relative; height: 55px; }
.input-wrap input { width: 100%; height: 100%; padding: 0 45px 0 18px; border: 1px solid #d2d2d2; border-radius: 10px; outline: none; background: #fff; color: #202020; font-size: 13px; text-align: right; transition: border-color .2s, box-shadow .2s; }
.input-wrap input::placeholder { color: #b8b8b8; opacity: 1; }
.input-wrap input:focus { border-color: #4b7f20; box-shadow: 0 0 0 3px rgb(75 127 32 / 12%); }
.input-icon, .password-toggle { position: absolute; color: #a7a7a7; fill: none; stroke: currentColor; stroke-width: 1.5; }
.input-icon { top: 50%; right: 13px; width: 22px; height: 22px; transform: translateY(-50%); }
.password-toggle { top: 50%; left: 12px; width: 23px; height: 23px; padding: 0; border: 0; background: transparent; cursor: pointer; transform: translateY(-50%); }
.password-toggle svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; stroke-width: 1.5; }
.password-group { margin-top: 22px; }
.remember-row { display: flex; align-items: center; gap: 8px; align-self: flex-start; margin-top: 20px; color: #555; font-size: 12px; cursor: pointer; }
.remember-row input { width: 17px; height: 17px; margin: 0; appearance: none; border: 1px solid #d1d1d1; border-radius: 5px; background: #fff; cursor: pointer; }
.remember-row input:checked { border-color: #4b7f20; background: #4b7f20; box-shadow: inset 0 0 0 3px #fff; }
.submit-button { height: 47px; margin-top: 46px; border: 0; border-radius: 9px; background: #4b851e; color: #fff; font-size: 14px; font-weight: 700; cursor: pointer; transition: background .2s, transform .2s; }
.submit-button:hover { background: #41751a; }
.submit-button:active { transform: translateY(1px); }
@media (max-width: 700px) { .login-page { padding: 20px 16px; } .login-card { min-height: auto; } .login-content { width: 100%; padding: 42px 28px 44px; } h1 { margin-bottom: 36px; } .submit-button { margin-top: 38px; } }
</style>
