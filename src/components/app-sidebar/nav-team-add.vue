<script setup lang="ts">
import { useForm } from '@tanstack/vue-form'
import { h } from 'vue'
import { useI18n } from 'vue-i18n'
import { toast } from 'vue-sonner'

import { Button } from '@/components/ui/button'
import { DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { FieldDescription, FieldError } from '@/components/ui/field'
import { FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import type { TeamAddValidator } from './validators/team.validator'

import { teamAddValidator } from './validators/team.validator'

const emits = defineEmits<{
  close: []
}>()

const { t } = useI18n()

const defaultValues: TeamAddValidator = {
  name: '',
  slug: '',
  logo: '',
}

const form = useForm({
  defaultValues,
  validators: {
    onSubmit: teamAddValidator,
    onBlur: teamAddValidator,
  },
  onSubmit: ({ value }) => {
    toast(t('common.submittedValues'), {
      position: 'top-center',
      description: h('pre', { class: 'mt-2 w-[340px] rounded-md bg-slate-950 p-4' }, h('code', { class: 'text-white' }, JSON.stringify(value, null, 2))),
    })

    emits('close')
  },
})
</script>

<template>
  <div>
    <DialogHeader>
      <DialogTitle>
        {{ t('sidebar.addTeamDialog.title') }}
      </DialogTitle>
      <DialogDescription>
        {{ t('sidebar.addTeamDialog.description') }}
      </DialogDescription>
    </DialogHeader>

    <form class="space-y-4" @submit.prevent="form.handleSubmit">
      <form.Field name="name">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="team-name" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive text-base">
              {{ t('sidebar.addTeamDialog.name') }}
            </Label>
            <Input
              id="team-name"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldDescription>
              {{ t('sidebar.addTeamDialog.nameDescription') }}
            </FieldDescription>
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>
      <form.Field name="slug">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="team-slug" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive text-base">
              {{ t('sidebar.addTeamDialog.slug') }}
            </Label>
            <Input
              id="team-slug"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldDescription>
              {{ t('sidebar.addTeamDialog.slugDescription') }}
            </FieldDescription>
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>
      <form.Field name="logo">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="team-logo" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive text-base">
              {{ t('sidebar.addTeamDialog.logo') }}
            </Label>
            <Input
              id="team-logo"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldDescription>
              {{ t('sidebar.addTeamDialog.logoDescription') }}
            </FieldDescription>
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>

      <div class="flex justify-start mt-4">
        <Button type="submit">
          {{ t('sidebar.addTeamDialog.submit') }}
        </Button>
      </div>
    </form>
  </div>
</template>
