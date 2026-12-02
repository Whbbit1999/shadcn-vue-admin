<script setup lang="ts">
import { useForm } from '@tanstack/vue-form'
import { h, watch } from 'vue'
import { toast } from 'vue-sonner'

import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/ui/field'
import { FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import type { User } from '../data/schema'
import type { UserValidator } from '../validators/user.validator'

import { userRoles, userStatus } from '../data/schema'
import { userValidator } from '../validators/user.validator'

const props = defineProps<{
  user?: User
}>()

const emits = defineEmits<{
  close: []
}>()

function getInitialValues(user?: User): UserValidator {
  return {
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    username: user?.username || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    status: user?.status || 'active',
    role: user?.role || 'cashier',
  }
}

const form = useForm({
  defaultValues: getInitialValues(props.user),
  validators: {
    onSubmit: userValidator,
    onBlur: userValidator,
  },
  onSubmit: ({ value }) => {
    const submitUser = props.user ? { ...value, id: props.user.id } : value
    toast('You submitted the following values:', {
      description: h(
        'pre',
        { class: 'mt-2 w-[340px] rounded-md bg-slate-950 p-4' },
        h('code', { class: 'text-white' }, JSON.stringify(submitUser, null, 2)),
      ),
    })

    emits('close')
  },
})

watch(() => props.user, (user) => {
  form.reset(getInitialValues(user), { keepDefaultValues: true })
})
</script>

<template>
  <div class="max-h-[500px] overflow-y-auto">
    <form class="space-y-8" @submit.prevent="form.handleSubmit">
      <form.Field name="firstName">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="user-first-name" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              First Name
            </Label>
            <Input
              id="user-first-name"
              type="text"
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
            <Label for="user-last-name" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              Last Name
            </Label>
            <Input
              id="user-last-name"
              type="text"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>
      <form.Field name="username">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="user-username" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              User Name
            </Label>
            <Input
              id="user-username"
              type="text"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>

      <form.Field name="email">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="user-email" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              Email address
            </Label>
            <Input
              id="user-email"
              type="email"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>

      <form.Field name="phoneNumber">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="user-phone-number" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              Phone Number
            </Label>
            <Input
              id="user-phone-number"
              type="text"
              :model-value="field.state.value"
              @input="field.handleChange($event.target.value)"
              @blur="field.handleBlur"
            />
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>

      <form.Field name="status">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="user-status" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              Status
            </Label>
            <Select
              :model-value="field.state.value"
              @update:model-value="(v:any) => {
                field.handleChange(v)
                field.handleBlur()
              }"
            >
              <SelectTrigger id="user-status" class="w-full">
                <SelectValue placeholder="Select a status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="st in userStatus" :key="st" :value="st">
                    {{ st }}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>
      <form.Field name="role">
        <template #default="{ field, state }">
          <FormItem>
            <Label for="user-role" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
              Role
            </Label>
            <Select
              :model-value="field.state.value"
              @update:model-value="(v: any) => {
                field.handleChange(v)
                field.handleBlur()
              }"
            >
              <SelectTrigger id="user-role" class="w-full">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="role in userRoles" :key="role" :value="role">
                    {{ role }}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError :errors="state.meta.errors" />
          </FormItem>
        </template>
      </form.Field>

      <Button type="submit" class="w-full">
        Save Changes
      </Button>
    </form>
  </div>
</template>
