<script setup lang="ts">
import { useForm } from '@tanstack/vue-form'
import { useI18n } from 'vue-i18n'
import { toast } from 'vue-sonner'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FieldError } from '@/components/ui/field'
import { FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

import type { SignUpValidator } from './validators/sign-up.validator'

import AuthTitle from './components/auth-title.vue'
import GitHubButton from './components/github-button.vue'
import GoogleButton from './components/google-button.vue'
import PrivacyPolicyButton from './components/privacy-policy-button.vue'
import TermsOfServiceButton from './components/terms-of-service-button.vue'
import { signUpValidator } from './validators/sign-up.validator'

const { t } = useI18n()

const defaultValues: SignUpValidator = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const form = useForm({
  defaultValues,
  validators: {
    onSubmit: signUpValidator,
    onBlur: signUpValidator,
  },
  onSubmit: ({ value }) => {
    toast.info(t('auth.signUp.submittedToast', { email: value.email }))
  },
})
</script>

<template>
  <div class="flex items-center justify-center min-h-screen p-4 min-w-screen">
    <main class="flex flex-col gap-4 w-full max-w-sm">
      <AuthTitle />
      <Card class="w-full max-w-sm sm:min-w-sm">
        <CardHeader>
          <CardTitle class="text-xl">
            {{ t('auth.signUp.title') }}
          </CardTitle>
          <CardDescription>
            {{ t('auth.signUp.description') }}
            {{ t('auth.signUp.hasAccount') }}
            <Button
              variant="link" class="px-0 text-muted-foreground"
              @click="$router.push('/auth/sign-in')"
            >
              {{ t('auth.signIn.title') }}
            </Button>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form class="grid gap-4" @submit.prevent="form.handleSubmit">
            <div class="grid grid-cols-2 gap-4 items-start">
              <form.Field name="firstName">
                <template #default="{ field, state }">
                  <FormItem>
                    <Label for="first-name" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
                      {{ t('auth.signUp.firstName') }}
                    </Label>
                    <Input
                      id="first-name"
                      type="text"
                      placeholder="Max"
                      :model-value="field.state.value"
                      @input="field.handleChange($event.target.value)"
                      @blur="field.handleBlur"
                    />
                    <FieldError :errors="state.meta.errors" />
                  </FormItem>
                </template>
              </form.Field>
              <form.Field name="lastName">
                <template #default="{ field, state }">
                  <FormItem>
                    <Label for="last-name" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
                      {{ t('auth.signUp.lastName') }}
                    </Label>
                    <Input
                      id="last-name"
                      type="text"
                      placeholder="Robinson"
                      :model-value="field.state.value"
                      @input="field.handleChange($event.target.value)"
                      @blur="field.handleBlur"
                    />
                    <FieldError :errors="state.meta.errors" />
                  </FormItem>
                </template>
              </form.Field>
            </div>
            <form.Field name="email">
              <template #default="{ field, state }">
                <FormItem>
                  <Label for="email" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
                    {{ t('email') }}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    :model-value="field.state.value"
                    @input="field.handleChange($event.target.value)"
                    @blur="field.handleBlur"
                  />
                  <FieldError :errors="state.meta.errors" />
                </FormItem>
              </template>
            </form.Field>
            <form.Field name="password">
              <template #default="{ field, state }">
                <FormItem>
                  <Label for="password" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
                    {{ t('password') }}
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="******"
                    :model-value="field.state.value"
                    @input="field.handleChange($event.target.value)"
                    @blur="field.handleBlur"
                  />
                  <FieldError :errors="state.meta.errors" />
                </FormItem>
              </template>
            </form.Field>
            <form.Field name="confirmPassword">
              <template #default="{ field, state }">
                <FormItem>
                  <Label for="confirm-password" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
                    {{ t('auth.signUp.confirmPassword') }}
                  </Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="******"
                    :model-value="field.state.value"
                    @input="field.handleChange($event.target.value)"
                    @blur="field.handleBlur"
                  />
                  <FieldError :errors="state.meta.errors" />
                </FormItem>
              </template>
            </form.Field>
            <Button type="submit" class="w-full">
              {{ t('auth.signUp.submit') }}
            </Button>

            <Separator :label="t('auth.orContinueWith')" />

            <div class="flex flex-col items-center justify-between gap-4">
              <GitHubButton />
              <GoogleButton />
            </div>

            <CardDescription>
              {{ t('auth.signUp.agreementPrefix') }}
              <TermsOfServiceButton />
              {{ t('auth.agreementAnd') }}
              <PrivacyPolicyButton />
            </CardDescription>
          </form>
        </CardContent>
      </Card>
    </main>
  </div>
</template>
