<script setup lang="ts">
import { computed, ref } from 'vue'
import { CASTLE_DEFINITIONS } from '~/data/cycles'
import { getCastleWaves } from '~/utils/tools'
import type { KinDetailSelection, KinSummary } from '~/types/dreamspell'

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const activeCastle = ref(1)
const castle = computed(() => CASTLE_DEFINITIONS[activeCastle.value - 1]!)
const waves = computed(() => getCastleWaves(activeCastle.value))

const selectKin = (kin: KinSummary, waveNumber: number): void => {
  emit('select', {
    kin,
    focus: 'kin',
    context: {
      title: `${castle.value.name} · 第 ${waveNumber} 波符`,
      description: `K${castle.value.startKin}–K${castle.value.endKin} · ${castle.value.direction} · ${castle.value.purpose}`,
    },
  })
}
</script>

<template>
  <section class="tool-view" aria-labelledby="castle-title">
    <div class="tool-heading">
      <div>
        <p class="data-label">5 × 52 Kin</p>
        <h2 id="castle-title">{{ castle.name }}</h2>
        <p class="tool-heading__meta">K{{ castle.startKin }}–K{{ castle.endKin }} · {{ castle.direction }} · {{ castle.purpose }}</p>
      </div>
    </div>

    <div class="castle-tabs" role="tablist" aria-label="選擇城堡">
      <button
        v-for="item in CASTLE_DEFINITIONS"
        :key="item.number"
        :class="[`castle-tab castle-tab--${item.color}`, { 'is-active': activeCastle === item.number }]"
        type="button"
        role="tab"
        :aria-selected="activeCastle === item.number"
        :aria-label="item.name"
        @click="activeCastle = item.number"
      >
        <span>{{ item.number }}</span>
        <small>{{ item.direction }}</small>
      </button>
    </div>

    <div class="castle-waves">
      <section v-for="wave in waves" :key="wave.number" class="castle-wave">
        <header class="castle-wave__heading">
          <span>0{{ wave.number }}</span>
          <img :src="wave.root.seal.glyphPath" alt="" width="600" height="600" aria-hidden="true">
          <div>
            <p class="data-label">K{{ wave.root.number }}</p>
            <h3>{{ wave.root.seal.name }}波符</h3>
          </div>
        </header>

        <div class="castle-wave__kins" role="list" :aria-label="`${wave.root.seal.name}波符`">
          <button
            v-for="kin in wave.members"
            :key="kin.number"
            class="glyph-kin-button"
            type="button"
            role="listitem"
            :aria-label="`Kin ${kin.number}，${kin.name}`"
            @click="selectKin(kin, wave.number)"
          >
            <span class="glyph-kin-button__glyphs" aria-hidden="true">
              <img :src="kin.tone.glyphPath" alt="" width="600" height="230">
              <img :src="kin.seal.glyphPath" alt="" width="600" height="600">
            </span>
            <small>K{{ kin.number }}</small>
          </button>
        </div>
      </section>
    </div>
  </section>
</template>
