<script setup lang="ts">
import {
  CalendarCheck2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
} from '@lucide/vue'
import { RADIAL_PLASMAS, WEEK_NAMES } from '~/data/dreamspell'
import type {
  GalacticTone,
  KinDetailSelection,
  KinSummary,
  SolarSeal,
} from '~/types/dreamspell'
import type { AppView } from '~/types/tools'

const { selectedDate, mayaDay, isToday, setDate, moveDate, goToday } = useSelectedDate()
const { canInstall, install } = useInstallPrompt()
const detailSelection = ref<KinDetailSelection | null>(null)
const activeView = ref<AppView>('today')

const weekName = computed(() => {
  const week = mayaDay.value.moonDate.week
  return week ? WEEK_NAMES[week - 1] : '—'
})

const radialPlasma = computed(() => {
  const plasma = mayaDay.value.moonDate.plasma
  return plasma ? RADIAL_PLASMAS[plasma - 1] ?? null : null
})

const handleDateChange = (event: Event): void => {
  const value = (event.target as HTMLInputElement).value
  void setDate(value)
}

const selectKin = (
  kin: KinSummary,
  title = '主 Kin',
  description?: string,
): void => {
  detailSelection.value = {
    kin,
    focus: 'kin',
    context: { title, description },
  }
}

const selectSeal = (kin: KinSummary, seal: SolarSeal, title: string): void => {
  detailSelection.value = {
    kin: { ...kin, seal },
    focus: 'seal',
    context: { title },
  }
}

const selectTone = (kin: KinSummary, tone: GalacticTone, title: string): void => {
  detailSelection.value = {
    kin: { ...kin, tone },
    focus: 'tone',
    context: { title },
  }
}

const closeDetail = (): void => {
  detailSelection.value = null
}

const handleKeyboard = (event: KeyboardEvent): void => {
  const target = event.target as HTMLElement | null
  if (target?.matches('input, textarea, select, button, a, [contenteditable="true"]')) return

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
watch(selectedDate, closeDetail)
watch(activeView, closeDetail)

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

    <AppViewTabs v-model="activeView" />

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

    <div
      v-if="activeView === 'today'"
      id="view-panel-today"
      class="view-panel"
      role="tabpanel"
      aria-labelledby="view-tab-today"
    >
      <OracleCompass :day="mayaDay" @select="detailSelection = $event" />

      <section class="kin-summary" aria-labelledby="kin-name">
      <div class="kin-summary__heading">
        <button
          class="kin-summary__index detail-trigger"
          type="button"
          :aria-label="`查看主 Kin ${mayaDay.kin.name}詳情`"
          @click="selectKin(mayaDay.kin)"
        >
          <span>Kin</span>
          <strong>{{ mayaDay.kin.number }}</strong>
        </button>

        <div>
          <div class="kin-summary__title">
            <h2 id="kin-name">
              <button
                class="kin-name-trigger detail-trigger"
                type="button"
                @click="selectKin(mayaDay.kin)"
              >
                <img
                  :src="mayaDay.kin.tone.glyphPath"
                  alt=""
                  width="600"
                  height="230"
                  aria-hidden="true"
                >
                <span>{{ mayaDay.kin.name }}</span>
              </button>
            </h2>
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
          <dd>
            <button
              class="fact-trigger detail-trigger"
              type="button"
              @click="selectSeal(mayaDay.kin, mayaDay.kin.seal, '太陽圖騰')"
            >
              {{ mayaDay.kin.seal.name }}
            </button>
          </dd>
        </div>
        <div>
          <dt>銀河調性</dt>
          <dd>
            <button
              class="fact-trigger detail-trigger"
              type="button"
              @click="selectTone(mayaDay.kin, mayaDay.kin.tone, '銀河調性')"
            >
              {{ mayaDay.kin.tone.number }} · {{ mayaDay.kin.tone.name }}
            </button>
          </dd>
        </div>
        <div>
          <dt>調性頻率</dt>
          <dd>
            <button
              class="fact-trigger detail-trigger"
              type="button"
              @click="selectTone(mayaDay.kin, mayaDay.kin.tone, '調性頻率')"
            >
              {{ mayaDay.kin.tone.power }} · {{ mayaDay.kin.tone.essence }}
            </button>
          </dd>
        </div>
      </dl>
      </section>

      <SynchronicCodes
        :psi="mayaDay.psiKin"
        :goddess-force="mayaDay.goddessForce"
        :wave="mayaDay.waveSpell"
        @select="detailSelection = $event"
      />

      <WaveSpellTrack :wave="mayaDay.waveSpell" @select="detailSelection = $event" />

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
          <dd class="plasma-value">
            <img
              v-if="radialPlasma"
              :src="radialPlasma.glyphPath"
              alt=""
              width="64"
              height="64"
              aria-hidden="true"
            >
            <span>{{ radialPlasma?.name ?? '—' }}</span>
          </dd>
        </div>
        <div>
          <dt>年度 Kin</dt>
          <dd>
            <button
              class="fact-trigger detail-trigger"
              type="button"
              @click="selectKin(mayaDay.yearKin, '年度 Kin', '當前 13 月亮年所對應的年度主題。')"
            >
              K{{ mayaDay.yearKin.number }} · {{ mayaDay.yearKin.name }}
            </button>
          </dd>
        </div>
      </dl>
      </section>
    </div>

    <MoonMatrix
      v-else-if="activeView === 'moon'"
      id="view-panel-moon"
      role="tabpanel"
      aria-labelledby="view-tab-moon"
      :day="mayaDay"
      @select="detailSelection = $event"
    />

    <KinMatrix
      v-else-if="activeView === 'kin260'"
      id="view-panel-kin260"
      role="tabpanel"
      aria-labelledby="view-tab-kin260"
      @select="detailSelection = $event"
    />

    <CastleOverview
      v-else-if="activeView === 'castles'"
      id="view-panel-castles"
      role="tabpanel"
      aria-labelledby="view-tab-castles"
      @select="detailSelection = $event"
    />

    <BirthProfiles
      v-else-if="activeView === 'profiles'"
      id="view-panel-profiles"
      role="tabpanel"
      aria-labelledby="view-tab-profiles"
      :selected-date="selectedDate"
      @select="detailSelection = $event"
    />

    <GroupKin
      v-else-if="activeView === 'group'"
      id="view-panel-group"
      role="tabpanel"
      aria-labelledby="view-tab-group"
      @select="detailSelection = $event"
      @open-profiles="activeView = 'profiles'"
    />

    <YearCycle
      v-else
      id="view-panel-years52"
      role="tabpanel"
      aria-labelledby="view-tab-years52"
      :selected-date="selectedDate"
      @select="detailSelection = $event"
    />

    <KinDetailDialog :selection="detailSelection" @close="closeDetail" />
  </main>
</template>
