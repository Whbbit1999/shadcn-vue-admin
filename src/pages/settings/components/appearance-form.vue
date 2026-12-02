<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { FieldDescription, FieldError } from '@/components/ui/field'
import { FormItem } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Spinner } from '@/components/ui/spinner'
import { useSystemConfig } from '@/composables/use-system-config'

import { appearanceValidator } from '../validators/appearance.validator'

const { t } = useI18n()

const KEY = 'appearance_config'
const DESCRIPTION = 'Customize the appearance of the app. Automatically switch between day and night themes.'
const DEFAULT_APPEARANCE_CONFIG_VALUE = {
  theme: 'light',
  font: 'inter',
} as const

const { isGetting, isPending, form } = useSystemConfig({
  key: KEY,
  description: DESCRIPTION,
  defaultValue: DEFAULT_APPEARANCE_CONFIG_VALUE,
  schema: appearanceValidator,
})
</script>

<template>
  <div>
    <h3 class="text-lg font-medium">
      {{ t('settings.appearance.title') }}
    </h3>
    <p class="text-sm text-muted-foreground">
      {{ t('settings.appearance.description') }}
    </p>
  </div>
  <Separator class="my-4" />

  <div v-if="isGetting">
    <Button variant="secondary" disabled size="sm">
      <Spinner />
      {{ t('common.pleaseWait') }}
    </Button>
  </div>

  <form v-if="!isGetting" class="space-y-8" @submit.prevent="form.handleSubmit">
    <form.Field name="font">
      <template #default="{ field, state }">
        <FormItem>
          <Label for="appearance-font" :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
            {{ t('settings.appearance.font') }}
          </Label>
          <Select
            :model-value="field.state.value"
            @update:model-value="$event => {
              field.handleChange($event as typeof DEFAULT_APPEARANCE_CONFIG_VALUE.font),
              field.handleBlur()
            }"
          >
            <SelectTrigger id="appearance-font">
              <SelectValue :placeholder="t('settings.appearance.fontPlaceholder')" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="inter">
                  Inter
                </SelectItem>
                <SelectItem value="manrope">
                  Manrope
                </SelectItem>
                <SelectItem value="system">
                  {{ t('theme.modes.system') }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            {{ t('settings.appearance.fontDescription') }}
          </FieldDescription>
          <FieldError :errors="state.meta.errors" />
        </FormItem>
      </template>
    </form.Field>

    <form.Field name="theme">
      <template #default="{ field, state }">
        <FormItem class="space-y-1">
          <Label :data-error="!!state.meta.errors?.length" class="data-[error=true]:text-destructive">
            {{ t('settings.appearance.theme') }}
          </Label>
          <FieldDescription>
            {{ t('settings.appearance.themeDescription') }}
          </FieldDescription>
          <FieldError :errors="state.meta.errors" />

          <RadioGroup
            class="grid max-w-md grid-cols-2 gap-8 pt-2"
            :model-value="field.state.value"
            @update:model-value="($event) => {
              field.handleChange($event as typeof DEFAULT_APPEARANCE_CONFIG_VALUE.theme),
              field.handleBlur()
            }"
          >
            <FormItem>
              <Label class="[&:has([data-state=checked])>div]:border-primary flex flex-col">
                <RadioGroupItem value="light" class="sr-only" />
                <div class="items-center p-1 border-2 rounded-md border-muted hover:border-accent">
                  <div class="space-y-2 rounded-sm bg-[#ecedef] p-2">
                    <div class="p-2 space-y-2 bg-white rounded-md shadow-xs">
                      <div class="h-2 w-20 rounded-lg bg-[#ecedef]" />
                      <div class="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                    </div>
                    <div class="flex items-center p-2 space-x-2 bg-white rounded-md shadow-xs">
                      <div class="h-4 w-4 rounded-full bg-[#ecedef]" />
                      <div class="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                    </div>
                    <div class="flex items-center p-2 space-x-2 bg-white rounded-md shadow-xs">
                      <div class="h-4 w-4 rounded-full bg-[#ecedef]" />
                      <div class="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                    </div>
                  </div>
                </div>
                <span class="block w-full p-2 font-normal text-center">
                  {{ t('theme.modes.light') }}
                </span>
              </Label>
            </FormItem>
            <FormItem>
              <Label class="[&:has([data-state=checked])>div]:border-primary flex flex-col">
                <RadioGroupItem value="dark" class="sr-only" />
                <div class="items-center p-2 space-y-2 border-2 rounded-md border-muted bg-popover hover:bg-accent hover:text-accent-foreground">
                  <div class="p-2 space-y-2 rounded-md shadow-xs bg-slate-950">
                    <div class="w-20 h-2 rounded-lg bg-slate-400" />
                    <div class="h-2 w-[100px] rounded-lg bg-slate-400" />
                  </div>
                  <div class="flex items-center p-2 space-x-2 rounded-md shadow-xs bg-slate-800">
                    <div class="size-4 rounded-full bg-slate-400" />
                    <div class="h-2 w-[100px] rounded-lg bg-slate-400" />
                  </div>
                  <div class="flex items-center p-2 space-x-2 rounded-md shadow-xs bg-slate-800">
                    <div class="size-4 rounded-full bg-slate-400" />
                    <div class="h-2 w-[100px] rounded-lg bg-slate-400" />
                  </div>
                </div>
                <span class="block w-full p-2 font-normal text-center">
                  {{ t('theme.modes.dark') }}
                </span>
              </Label>
            </FormItem>
          </RadioGroup>
        </FormItem>
      </template>
    </form.Field>

    <div class="flex justify-start">
      <Button type="submit" :disabled="isPending">
        <Spinner v-if="isPending" size="sm" />
        {{ t('settings.appearance.submit') }}
      </Button>
    </div>
  </form>
</template>
