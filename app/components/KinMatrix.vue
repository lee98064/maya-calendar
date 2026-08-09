<script setup lang="ts">
import { GALACTIC_TONES, SOLAR_SEALS } from '~/data/dreamspell'
import { getKinMatrix } from '~/utils/tools'
import type { KinDetailSelection, KinSummary } from '~/types/dreamspell'

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const matrix = getKinMatrix()

const selectKin = (kin: KinSummary): void => {
  emit('select', {
    kin,
    focus: 'kin',
    context: {
      title: '260 Kin 總覽',
      description: `第 ${kin.seal.number} 圖騰 × 第 ${kin.tone.number} 調性`,
    },
  })
}
</script>

<template>
  <section class="tool-view tool-view--wide" aria-labelledby="kin-matrix-title">
    <div class="tool-heading">
      <div>
        <p class="data-label">20 圖騰 × 13 調性</p>
        <h2 id="kin-matrix-title">260 Kin 總覽</h2>
      </div>
      <div class="matrix-legend" aria-label="矩陣標記">
        <span><i class="portal-mark" />銀河啟動之門</span>
        <span><i class="mystic-mark" />神秘柱</span>
      </div>
    </div>

    <div class="kin-matrix-scroll" tabindex="0" aria-label="260 Kin 矩陣，可水平捲動">
      <div class="kin-matrix" role="grid" aria-label="260 Kin 總覽">
        <span class="kin-matrix__corner" aria-hidden="true">Kin</span>
        <div
          v-for="tone in GALACTIC_TONES"
          :key="tone.number"
          class="kin-matrix__tone"
          role="columnheader"
          :title="`${tone.number} · ${tone.name}`"
        >
          <img :src="tone.glyphPath" alt="" width="600" height="230" aria-hidden="true">
          <span>{{ tone.number }}</span>
        </div>

        <template v-for="(row, rowIndex) in matrix" :key="rowIndex">
          <div class="kin-matrix__seal" role="rowheader" :title="SOLAR_SEALS[rowIndex]?.name">
            <img :src="SOLAR_SEALS[rowIndex]?.glyphPath" alt="" width="600" height="600" aria-hidden="true">
            <span>{{ rowIndex + 1 }}</span>
          </div>
          <button
            v-for="kin in row"
            :key="kin.number"
            class="kin-cell"
            :class="[
              `seal-color-bg--${kin.seal.color}`,
              { 'is-portal': kin.isGalacticPortal, 'is-mystic': kin.isMysticColumn },
            ]"
            type="button"
            role="gridcell"
            :title="`K${kin.number} · ${kin.name}`"
            :aria-label="`Kin ${kin.number}，${kin.name}`"
            @click="selectKin(kin)"
          >
            {{ kin.number }}
          </button>
        </template>
      </div>
    </div>
  </section>
</template>
