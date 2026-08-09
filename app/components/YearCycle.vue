<script setup lang="ts">
import { computed, ref } from 'vue'
import { isValidDateKey } from '~/utils/dreamspell'
import { getYearCycle } from '~/utils/tools'
import type { DateKey, KinDetailSelection, KinSummary } from '~/types/dreamspell'
import type { YearCyclePosition } from '~/types/tools'

const props = defineProps<{
  selectedDate: DateKey
}>()

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const { profiles } = useBirthProfiles()
const selectedProfileId = ref('')
const birthDate = ref<DateKey>(props.selectedDate)
const cycle = computed(() => getYearCycle(birthDate.value, props.selectedDate))

const chooseProfile = (event: Event): void => {
  const id = (event.target as HTMLSelectElement).value
  selectedProfileId.value = id
  const profile = profiles.value.find(item => item.id === id)
  if (profile) birthDate.value = profile.date
}

const handleBirthDate = (event: Event): void => {
  const value = (event.target as HTMLInputElement).value
  if (!isValidDateKey(value)) return
  birthDate.value = value
  selectedProfileId.value = ''
}

const profileName = computed(() => (
  profiles.value.find(profile => profile.id === selectedProfileId.value)?.name
))

const selectKin = (kin: KinSummary, position: YearCyclePosition): void => {
  emit('select', {
    kin,
    focus: 'kin',
    context: {
      title: `52 年週期 · ${position.age} 歲`,
      description: `${position.year} · ${profileName.value ?? birthDate.value.replaceAll('-', '/')}`,
    },
  })
}
</script>

<template>
  <section class="tool-view" aria-labelledby="year-cycle-title">
    <div class="tool-heading">
      <div>
        <p class="data-label">每年 +105 Kin</p>
        <h2 id="year-cycle-title">52 年週期</h2>
      </div>
      <p v-if="cycle.currentAge !== null" class="section-value">
        {{ cycle.currentAge }} 歲 · 週期 {{ cycle.cycleAge }}
      </p>
    </div>

    <div class="cycle-controls">
      <label v-if="profiles.length">
        <span>出生檔案</span>
        <select :value="selectedProfileId" @change="chooseProfile">
          <option value="">自訂日期</option>
          <option v-for="profile in profiles" :key="profile.id" :value="profile.id">
            {{ profile.name }}
          </option>
        </select>
      </label>
      <label>
        <span>出生日期</span>
        <input type="date" :value="birthDate" @input="handleBirthDate">
      </label>
      <div class="cycle-birth-kin">
        <span>出生 Kin</span>
        <strong>K{{ cycle.birthKin.number }} · {{ cycle.birthKin.name }}</strong>
      </div>
    </div>

    <div class="year-cycle-grid" role="list" aria-label="52 年 Kin 週期">
      <button
        v-for="position in cycle.positions"
        :key="position.age"
        class="year-position"
        :class="{ 'is-current': position.isCurrent }"
        type="button"
        role="listitem"
        :aria-current="position.isCurrent ? 'true' : undefined"
        :aria-label="`${position.age} 歲，${position.year} 年，Kin ${position.kin.number} ${position.kin.name}`"
        @click="selectKin(position.kin, position)"
      >
        <span class="year-position__age">{{ position.age }}<small>歲</small></span>
        <span class="year-position__glyphs" aria-hidden="true">
          <img :src="position.kin.tone.glyphPath" alt="" width="600" height="230">
          <img :src="position.kin.seal.glyphPath" alt="" width="600" height="600">
        </span>
        <small>K{{ position.kin.number }}</small>
      </button>
    </div>
  </section>
</template>
