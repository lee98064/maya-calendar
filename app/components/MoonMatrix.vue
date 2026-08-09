<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import { PLASMA_NAMES, RADIAL_PLASMAS, WEEK_NAMES } from '~/data/dreamspell'
import { getMoonMatrix } from '~/utils/tools'
import type { KinDetailSelection, MayaDay } from '~/types/dreamspell'
import type { MoonMatrixDay } from '~/types/tools'

const props = defineProps<{
  day: MayaDay
}>()

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const activeMoon = ref(props.day.moonDate.moon ?? 13)
const matrix = computed(() => getMoonMatrix(props.day.date, activeMoon.value))

watch(
  () => props.day.date,
  () => {
    activeMoon.value = props.day.moonDate.moon ?? 13
  },
)

const formatDates = (dates: readonly string[]): string => dates
  .map(date => date.slice(5).replace('-', '/'))
  .join(' · ')

const selectDay = (day: MoonMatrixDay): void => {
  emit('select', {
    kin: day.kin,
    focus: 'kin',
    context: {
      title: `${matrix.value.moon.name} · 第 ${day.number} 日`,
      description: `${WEEK_NAMES[day.week - 1]} · ${PLASMA_NAMES[day.plasma - 1]} · ${formatDates(day.dates)}`,
    },
  })
}
</script>

<template>
  <section class="tool-view" aria-labelledby="moon-matrix-title">
    <div class="tool-heading">
      <div>
        <p class="data-label">13 月亮 · 4 × 7</p>
        <h2 id="moon-matrix-title">第 {{ matrix.moon.number }} 月 · {{ matrix.moon.name }}</h2>
        <p class="tool-heading__meta">{{ matrix.moon.power }} · {{ matrix.moon.action }} · {{ matrix.moon.essence }}</p>
      </div>
      <div class="tool-stepper" aria-label="切換月亮">
        <button
          class="icon-button"
          type="button"
          title="上一月"
          aria-label="上一月"
          :disabled="activeMoon === 1"
          @click="activeMoon -= 1"
        >
          <ChevronLeft :size="19" aria-hidden="true" />
        </button>
        <span>{{ activeMoon }}/13</span>
        <button
          class="icon-button"
          type="button"
          title="下一月"
          aria-label="下一月"
          :disabled="activeMoon === 13"
          @click="activeMoon += 1"
        >
          <ChevronRight :size="19" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div class="moon-matrix" role="grid" aria-label="28 日月亮矩陣">
      <div
        v-for="plasma in RADIAL_PLASMAS"
        :key="plasma.number"
        class="moon-matrix__weekday"
        role="columnheader"
      >
        <img
          :src="plasma.glyphPath"
          alt=""
          width="64"
          height="64"
          aria-hidden="true"
        >
        <span>{{ plasma.name }}</span>
        <small>{{ plasma.number }}</small>
      </div>

      <button
        v-for="matrixDay in matrix.days"
        :key="matrixDay.number"
        class="moon-day"
        :class="{
          'is-selected': matrixDay.dates.includes(props.day.date),
          'is-portal': matrixDay.kin.isGalacticPortal,
        }"
        type="button"
        role="gridcell"
        :aria-label="`第 ${matrixDay.number} 日，${formatDates(matrixDay.dates)}，Kin ${matrixDay.kin.number} ${matrixDay.kin.name}`"
        :aria-current="matrixDay.dates.includes(props.day.date) ? 'date' : undefined"
        @click="selectDay(matrixDay)"
      >
        <span class="moon-day__number">{{ matrixDay.number }}</span>
        <span class="moon-day__glyphs" aria-hidden="true">
          <img :src="matrixDay.kin.tone.glyphPath" alt="" width="600" height="230">
          <img :src="matrixDay.kin.seal.glyphPath" alt="" width="600" height="600">
        </span>
        <small>K{{ matrixDay.kin.number }}</small>
        <span class="moon-day__date">{{ formatDates(matrixDay.dates) }}</span>
      </button>
    </div>
  </section>
</template>
