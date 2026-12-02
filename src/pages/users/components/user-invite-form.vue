<script setup lang="ts">
import { SendIcon } from '@lucide/vue'
import { useForm } from '@tanstack/vue-form'
import { h } from 'vue'
import { useI18n } from 'vue-i18n'
import { toast } from 'vue-sonner'

import Button from '@/components/ui/button/Button.vue'
import { FieldError } from '@/components/ui/field'
import { FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

import type { UserInviteValidator } from '../validators/user-invite.validator'

import { userRoles } from '../data/schema'
import { userInviteValidator } from '../validators/user-invite.validator'

const emits = defineEmits<{
  close: []
}>()

const { t } = useI18n()

const defaultValues: UserInviteValidator = {
  email: '',
  role: 'cashier',
  description: '',
}

const form = useForm({
  defaultValues,
  validators: {
    onSubmit: userInviteValidator,
    onBlur: userInviteValidator,
  },
  onSubmit: ({ value }) => {
    toast(t('common.submittedValues'), {
      description: h(
        'pre',
        { class: 'mt-2 w-[340px] rounded-md bg-slate-950 p-4' },
        h('code', { class: 'text-white' }, JSON.stringify(value, null, 2)),
      ),
    })

    form.reset()
    emits('close')
  },
})
</script>

<template>
  <form class="space-y-8" @submit.prevent="form.handleSubmit">
    <form.Field name="email">
      <template #default="{ field, state }">
        <FormItem>
          <Label for="invite-email" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
            {{ t('users.form.email') }}
          </Label>
          <Input
            id="invite-email"
            type="email"
            :model-value="field.state.value"
            @input="field.handleChange($event.target.value)"
            @blur="field.handleBlur"
          />
          <FieldError :errors="state.meta.errors" />
        </FormItem>
      </template>
    </form.Field>

    <form.Field name="role">
      <template #default="{ field, state }">
        <FormItem>
          <Label for="invite-role" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
            {{ t('users.form.role') }}
            <span class="text-destructive"> *</span>
          </Label>
          <Select
            :model-value="field.state.value"
            @update:model-value="(v: any) => {
              field.handleChange(v)
              field.handleBlur()
            }"
          >
            <SelectTrigger id="invite-role" class="w-full">
              <SelectValue :placeholder="t('users.form.rolePlaceholder')" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem v-for="role in userRoles" :key="role" :value="role">
                  {{ t(`users.roles.${role}`) }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldError :errors="state.meta.errors" />
        </FormItem>
      </template>
    </form.Field>

    <form.Field name="description">
      <template #default="{ field, state }">
        <FormItem>
          <Label for="invite-description" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
            {{ t('users.inviteDialog.descriptionOptional') }}
          </Label>
          <Textarea
            id="invite-description"
            :model-value="field.state.value"
            @input="field.handleChange($event.target.value)"
            @blur="field.handleBlur"
          />
          <FieldError :errors="state.meta.errors" />
        </FormItem>
      </template>
    </form.Field>

    <Button type="submit" class="w-full">
      {{ t('users.inviteDialog.submit') }}
      <SendIcon />
    </Button>
  </form>
</template>
