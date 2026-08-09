<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { calculateMayaDay } from '~/utils/dreamspell'
import { getGroupKin } from '~/utils/tools'
import type { KinDetailSelection, KinSummary } from '~/types/dreamspell'

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
  openProfiles: []
}>()

const { profiles } = useBirthProfiles()
const selectedIds = ref<string[]>([])

const profileRows = computed(() => profiles.value.map(profile => ({
  profile,
  kin: calculateMayaDay(profile.date).kin,
})))

watch(profiles, (current) => {
  const available = new Set(current.map(profile => profile.id))
  selectedIds.value = selectedIds.value.filter(id => available.has(id))
})

const selectedRows = computed(() => profileRows.value.filter(row => selectedIds.value.includes(row.profile.id)))
const result = computed(() => selectedRows.value.length >= 2
  ? getGroupKin(selectedRows.value.map(row => row.kin.number))
  : null)

const selectKin = (kin: KinSummary, title: string, description?: string): void => {
  emit('select', {
    kin,
    focus: 'kin',
    context: { title, description },
  })
}
</script>

<template>
  <section class="tool-view" aria-labelledby="group-title">
    <div class="tool-heading">
      <div>
        <p class="data-label">Kin 加總 · 260 循環</p>
        <h2 id="group-title">群組 Kin</h2>
      </div>
      <p class="section-value">{{ selectedIds.length }} 人</p>
    </div>

    <div v-if="profileRows.length" class="group-selector" role="group" aria-label="選擇群組成員">
      <label v-for="row in profileRows" :key="row.profile.id" class="group-member">
        <input v-model="selectedIds" type="checkbox" :value="row.profile.id">
        <span class="group-member__glyph" aria-hidden="true">
          <img :src="row.kin.seal.glyphPath" alt="" width="600" height="600">
        </span>
        <span>
          <strong>{{ row.profile.name }}</strong>
          <small>K{{ row.kin.number }} · {{ row.kin.name }}</small>
        </span>
      </label>
    </div>

    <button v-else class="tool-empty tool-empty--button" type="button" @click="emit('openProfiles')">
      建立出生檔案
    </button>

    <section v-if="result" class="group-result" aria-labelledby="group-result-title">
      <button
        class="group-result__kin"
        type="button"
        :aria-label="`查看群組 Kin ${result.kin.number} ${result.kin.name}`"
        @click="selectKin(result.kin, '群組 Kin', `${selectedRows.map(row => row.profile.name).join(' + ')} · ${result.total} → K${result.kin.number}`)"
      >
        <span class="group-result__glyphs" aria-hidden="true">
          <img :src="result.kin.tone.glyphPath" alt="" width="600" height="230">
          <img :src="result.kin.seal.glyphPath" alt="" width="600" height="600">
        </span>
        <span>
          <p class="data-label">群組合成</p>
          <strong id="group-result-title">K{{ result.kin.number }} · {{ result.kin.name }}</strong>
          <small>{{ result.total }} → {{ result.kin.number }}</small>
        </span>
      </button>

      <div class="group-equation" aria-label="群組 Kin 加總">
        <button
          v-for="row in selectedRows"
          :key="row.profile.id"
          type="button"
          @click="selectKin(row.kin, `群組成員 · ${row.profile.name}`, row.profile.date.replaceAll('-', '/'))"
        >
          <span>{{ row.profile.name }}</span>
          <strong>K{{ row.kin.number }}</strong>
        </button>
      </div>
    </section>

    <p v-else-if="profileRows.length" class="tool-empty">請選擇至少 2 位成員</p>
  </section>
</template>
