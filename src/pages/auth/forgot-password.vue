<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import AuthTitle from './components/auth-title.vue'

const { t } = useI18n()
</script>

<template>
  <div class="flex items-center justify-center min-h-screen w-full p-4">
    <main class="flex flex-col gap-4 w-full max-w-sm">
      <AuthTitle />
      <Card class="w-full max-w-sm sm:min-w-sm">
        <CardHeader>
          <CardTitle class="text-2xl">
            {{ t('auth.forgotPassword.title') }}
          </CardTitle>
          <CardDescription>
            {{ t('auth.forgotPassword.description') }}
          </CardDescription>
        </CardHeader>
        <CardContent class="grid gap-4">
          <div class="grid gap-2">
            <Label for="email">
              {{ t('email') }}
            </Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
        </CardContent>
        <CardFooter class="flex flex-col gap-2">
          <Button class="w-full">
            {{ t('forgotPasswordPage.continue') }}
          </Button>

          <CardDescription>
            {{ t('auth.forgotPassword.noAccount') }}
            <Button
              variant="link" class="px-0 text-muted-foreground"
              @click="$router.push('/auth/sign-up')"
            >
              {{ t('auth.forgotPassword.signUp') }}
            </Button>
          </CardDescription>
        </CardFooter>
      </Card>
    </main>
  </div>
</template>
