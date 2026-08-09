<script setup lang="ts">
import type { AppView } from '~/types/tools'

const props = defineProps<{
  modelValue: AppView
}>()

const emit = defineEmits<{
  'update:modelValue': [view: AppView]
}>()

const views: readonly { value: AppView, label: string }[] = [
  { value: 'today', label: '今日' },
  { value: 'moon', label: '月亮矩陣' },
  { value: 'kin260', label: '260 Kin' },
  { value: 'castles', label: '五城堡' },
  { value: 'profiles', label: '出生檔案' },
  { value: 'group', label: '群組 Kin' },
  { value: 'years52', label: '52 年' },
] as const
</script>

<template>
  <nav class="view-tabs-scroll" aria-label="日曆工具">
    <div class="view-tabs" role="tablist" aria-label="日曆工具">
      <button
        v-for="view in views"
        :id="`view-tab-${view.value}`"
        :key="view.value"
        class="view-tab"
        :class="{ 'is-active': props.modelValue === view.value }"
        type="button"
        role="tab"
        :aria-selected="props.modelValue === view.value"
        :aria-controls="`view-panel-${view.value}`"
        @click="emit('update:modelValue', view.value)"
      >
        {{ view.label }}
      </button>
    </div>
  </nav>
</template>
