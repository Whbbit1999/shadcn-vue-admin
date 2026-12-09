<script setup lang="ts">
import AuthTitle from './components/auth-title.vue'
import LoginForm from './components/login-form.vue'
</script>

<template>
  <div class="flex items-center justify-center min-h-screen w-full p-4">
    <main class="flex flex-col gap-4 w-full max-w-sm">
      <AuthTitle />
      <LoginForm />
    </main>
  </div>
</template>
