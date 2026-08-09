<script setup lang="ts">
import { X } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SealDetailSection from '~/components/SealDetailSection.vue'
import ToneDetailSection from '~/components/ToneDetailSection.vue'
import type { KinDetailSelection } from '~/types/dreamspell'

const props = defineProps<{
  selection: KinDetailSelection | null
}>()

const emit = defineEmits<{
  close: []
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
let restoreTarget: HTMLElement | null = null

const showSeal = computed(() => props.selection?.focus !== 'tone')
const showTone = computed(() => props.selection?.focus !== 'seal')

const lockScroll = (): void => {
  document.body.classList.add('has-detail-dialog')
}

const unlockScroll = (): void => {
  document.body.classList.remove('has-detail-dialog')
}

const openDialog = async (): Promise<void> => {
  const element = dialog.value
  if (!element || element.open) return

  restoreTarget = document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null

  if (typeof element.showModal === 'function') {
    element.showModal()
  } else {
    element.setAttribute('open', '')
  }

  lockScroll()
  await nextTick()
  closeButton.value?.focus()
}

const closeDialog = (): void => {
  const element = dialog.value
  if (element?.open) {
    if (typeof element.close === 'function') {
      element.close()
    } else {
      element.removeAttribute('open')
    }
  }

  unlockScroll()
  const target = restoreTarget
  restoreTarget = null
  nextTick(() => target?.focus())
}

const requestClose = (): void => emit('close')

const handleBackdrop = (event: MouseEvent): void => {
  if (event.target === event.currentTarget) requestClose()
}

const handleKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') {
    event.preventDefault()
    requestClose()
    return
  }

  if (event.key !== 'Tab' || !dialog.value) return

  const focusable = Array.from(
    dialog.value.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter(element => !element.hasAttribute('hidden'))

  if (focusable.length === 0) {
    event.preventDefault()
    return
  }

  const first = focusable[0]!
  const last = focusable[focusable.length - 1]!

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.selection,
  (selection) => {
    if (selection) void openDialog()
    else closeDialog()
  },
  { flush: 'post' },
)

onMounted(() => {
  if (props.selection) void openDialog()
})

onBeforeUnmount(() => {
  unlockScroll()
  restoreTarget?.focus()
})
</script>

<template>
  <dialog
    ref="dialog"
    :class="[
      'kin-detail-dialog',
      props.selection ? `detail-theme--${props.selection.kin.seal.color}` : '',
    ]"
    aria-labelledby="kin-detail-title"
    @cancel.prevent="requestClose"
    @click="handleBackdrop"
    @keydown="handleKeydown"
  >
    <article v-if="props.selection" class="kin-detail-panel">
      <header class="kin-detail-header">
        <div class="kin-detail-header__identity">
          <div class="kin-detail-header__glyphs" aria-hidden="true">
            <img
              class="kin-detail-header__tone"
              :src="props.selection.kin.tone.glyphPath"
              alt=""
              width="600"
              height="230"
            >
            <img
              class="kin-detail-header__seal"
              :src="props.selection.kin.seal.glyphPath"
              alt=""
              width="600"
              height="600"
            >
          </div>
          <div>
            <p class="data-label">K{{ props.selection.kin.number }} · {{ props.selection.context.title }}</p>
            <h2 id="kin-detail-title">{{ props.selection.kin.name }}</h2>
          </div>
        </div>

        <button
          ref="closeButton"
          class="icon-button kin-detail-close"
          type="button"
          title="關閉詳情"
          aria-label="關閉詳情"
          @click="requestClose"
        >
          <X :size="21" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </header>

      <div class="kin-detail-content">
        <section
          v-if="props.selection.context.description || props.selection.context.question"
          class="detail-context"
          aria-labelledby="detail-context-title"
        >
          <p class="data-label">目前情境</p>
          <h3 id="detail-context-title">{{ props.selection.context.title }}</h3>
          <p v-if="props.selection.context.description">
            {{ props.selection.context.description }}
          </p>
          <blockquote v-if="props.selection.context.question" class="detail-question">
            <span>當下提問</span>
            <p>{{ props.selection.context.question }}</p>
          </blockquote>
        </section>

        <SealDetailSection v-if="showSeal" :seal="props.selection.kin.seal" />
        <ToneDetailSection v-if="showTone" :tone="props.selection.kin.tone" />

        <p class="detail-disclaimer">內容供 Dreamspell 自我探索使用，不作宿命或醫療判斷。</p>
      </div>
    </article>
  </dialog>
</template>
