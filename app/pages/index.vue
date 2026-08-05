<script setup lang="ts">
import {
  CalendarCheck2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
} from '@lucide/vue'
import { PLASMA_NAMES, WEEK_NAMES } from '~/data/dreamspell'

const { selectedDate, mayaDay, isToday, setDate, moveDate, goToday } = useSelectedDate()
const { canInstall, install } = useInstallPrompt()

const weekName = computed(() => {
  const week = mayaDay.value.moonDate.week
  return week ? WEEK_NAMES[week - 1] : '—'
})

const plasmaName = computed(() => {
  const plasma = mayaDay.value.moonDate.plasma
  return plasma ? PLASMA_NAMES[plasma - 1] : '—'
})

const handleDateChange = (event: Event): void => {
  const value = (event.target as HTMLInputElement).value
  void setDate(value)
}

const handleKeyboard = (event: KeyboardEvent): void => {
  const target = event.target as HTMLElement | null
  if (target?.matches('input, textarea, select, [contenteditable="true"]')) return

  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    void moveDate(-1)
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault()
    void moveDate(1)
  }
}

onMounted(() => window.addEventListener('keydown', handleKeyboard))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeyboard))

</script>

<template>
  <main :class="['app-shell', `theme--${mayaDay.kin.seal.color}`]">
    <header class="app-header">
      <div>
        <p class="app-kicker">Dreamspell 13:20</p>
        <h1>Kin 日曆</h1>
      </div>

      <button
        v-if="canInstall"
        class="icon-button"
        type="button"
        title="安裝 App"
        aria-label="安裝 App"
        @click="install"
      >
        <Download :size="20" :stroke-width="1.8" aria-hidden="true" />
      </button>
    </header>

    <nav class="date-nav" aria-label="選擇日期">
      <button
        class="icon-button"
        type="button"
        title="前一天"
        aria-label="前一天"
        @click="moveDate(-1)"
      >
        <ChevronLeft :size="21" aria-hidden="true" />
      </button>

      <div class="date-picker">
        <CalendarDays :size="18" :stroke-width="1.8" aria-hidden="true" />
        <input
          type="date"
          :value="selectedDate"
          aria-label="選擇日期"
          title="選擇日期"
          @input="handleDateChange"
        >
      </div>

      <button
        class="icon-button"
        type="button"
        title="後一天"
        aria-label="後一天"
        @click="moveDate(1)"
      >
        <ChevronRight :size="21" aria-hidden="true" />
      </button>

      <button
        class="icon-button"
        type="button"
        title="回到今天"
        aria-label="回到今天"
        :disabled="isToday"
        @click="goToday"
      >
        <CalendarCheck2 :size="19" :stroke-width="1.8" aria-hidden="true" />
      </button>
    </nav>

    <OracleCompass :day="mayaDay" />

    <section class="kin-summary" aria-labelledby="kin-name">
      <div class="kin-summary__heading">
        <div class="kin-summary__index">
          <span>Kin</span>
          <strong>{{ mayaDay.kin.number }}</strong>
        </div>

        <div>
          <div class="kin-summary__title">
            <img
              :src="mayaDay.kin.tone.glyphPath"
              alt=""
              width="600"
              height="230"
              aria-hidden="true"
            >
            <h2 id="kin-name">{{ mayaDay.kin.name }}</h2>
          </div>
          <p class="keywords">{{ mayaDay.kin.seal.keywords.join(' · ') }}</p>
        </div>
      </div>

      <p
        v-if="mayaDay.kin.isGalacticPortal || mayaDay.kin.isMysticColumn"
        class="kin-flag"
      >
        {{ mayaDay.kin.isGalacticPortal ? '銀河啟動之門' : '神秘柱' }}
      </p>

      <dl class="kin-facts">
        <div>
          <dt>太陽圖騰</dt>
          <dd>{{ mayaDay.kin.seal.name }}</dd>
        </div>
        <div>
          <dt>銀河調性</dt>
          <dd>{{ mayaDay.kin.tone.number }} · {{ mayaDay.kin.tone.name }}</dd>
        </div>
        <div>
          <dt>調性頻率</dt>
          <dd>{{ mayaDay.kin.tone.power }} · {{ mayaDay.kin.tone.essence }}</dd>
        </div>
      </dl>
    </section>

    <SynchronicCodes
      :psi="mayaDay.psiKin"
      :goddess-force="mayaDay.goddessForce"
      :wave="mayaDay.waveSpell"
    />

    <WaveSpellTrack :wave="mayaDay.waveSpell" />

    <section class="data-section moon-section" aria-labelledby="moon-title">
      <div class="section-heading">
        <div>
          <p class="data-label">同步曆</p>
          <h2 id="moon-title">13 月亮</h2>
        </div>
        <p v-if="mayaDay.specialDay === 'leap-day'" class="section-value">閏日</p>
      </div>

      <dl class="moon-grid">
        <div>
          <dt>月日</dt>
          <dd>{{ mayaDay.moonDate.label }}</dd>
        </div>
        <div>
          <dt>週頻率</dt>
          <dd>{{ weekName }}</dd>
        </div>
        <div>
          <dt>等離子</dt>
          <dd>{{ plasmaName }}</dd>
        </div>
        <div>
          <dt>年度 Kin</dt>
          <dd>K{{ mayaDay.yearKin.number }} · {{ mayaDay.yearKin.name }}</dd>
        </div>
      </dl>
    </section>
  </main>
</template>
