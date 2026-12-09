<script setup lang="ts">
import { shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { toast } from 'vue-sonner'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { AUTH_CONFIG } from '@/config/auth'

import AuthTitle from './components/auth-title.vue'

const { t } = useI18n()
const value = shallowRef('')

function handleComplete(code: string) {
  toast.success(t('auth.otp.enteredToast', { code }))
}

function handleVerify() {
  if (value.value.length < 6)
    return

  toast.success(t('auth.otp.verifiedToast', { code: value.value }))
}

function handleResend() {
  value.value = ''
  toast.info(t('auth.otp.resentToast'))
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen p-4 min-w-screen">
    <main class="flex flex-col gap-4 w-full max-w-sm">
      <AuthTitle />
      <Card class="w-full max-w-sm sm:min-w-sm">
        <CardHeader>
          <CardTitle class="text-2xl">
            {{ t('auth.otp.title') }}
          </CardTitle>
          <CardDescription>
            {{ t('auth.otp.description') }}
          </CardDescription>
        </CardHeader>
        <CardContent class="grid gap-4">
          <div class="flex items-center justify-center gap-2">
            <span v-if="AUTH_CONFIG.otpPrefix" class="text-xl">{{ AUTH_CONFIG.otpPrefix }}</span>
            <span v-if="AUTH_CONFIG.otpPrefix">-</span>

            <InputOTP
              v-model="value"
              :maxlength="6"
              @complete="handleComplete"
            >
              <InputOTPGroup>
                <InputOTPSlot
                  v-for="index in 6"
                  :key="index"
                  :index="index - 1"
                />
              </InputOTPGroup>
            </InputOTP>
          </div>
        </CardContent>
        <CardFooter class="flex flex-col gap-2">
          <Button class="w-full" :disabled="value.length < 6" @click="handleVerify">
            {{ t('auth.otp.verify') }}
          </Button>

          <CardDescription>
            {{ t('auth.otp.notReceived') }}
            <Button variant="link" class="px-0 text-muted-foreground" @click="handleResend">
              {{ t('auth.otp.resend') }}
            </Button>
          </CardDescription>
        </CardFooter>
      </Card>
    </main>
  </div>
</template>
