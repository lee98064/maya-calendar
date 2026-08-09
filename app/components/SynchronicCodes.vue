<script setup lang="ts">
import type { KinDetailSelection, KinSummary, WaveSpell } from '~/types/dreamspell'

const props = defineProps<{
  psi: KinSummary | null
  goddessForce: KinSummary
  wave: WaveSpell
}>()

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const selectKin = (
  kin: KinSummary,
  title: string,
  description: string,
): void => {
  emit('select', {
    kin,
    focus: 'kin',
    context: { title, description },
  })
}
</script>

<template>
  <section class="synchronic-codes" aria-label="同步印記">
    <button
      class="synchronic-code"
      type="button"
      :disabled="!props.psi"
      :aria-label="props.psi ? `查看 PSI ${props.psi.name}詳情` : '時間之外日無 PSI 印記'"
      @click="props.psi && selectKin(props.psi, 'PSI 心智印記', '呈現固定同步曆日期所對應的心智印記，可作為當日內在觀察的補充視角。')"
    >
      <img
        v-if="props.psi"
        :src="props.psi.seal.glyphPath"
        alt=""
        width="600"
        height="600"
        aria-hidden="true"
      >
      <span v-else class="synchronic-code__empty" aria-hidden="true">—</span>
      <div>
        <p class="data-label">PSI</p>
        <strong>{{ props.psi ? `K${props.psi.number}` : '—' }}</strong>
        <small>{{ props.psi?.name ?? '時間之外日' }}</small>
      </div>
    </button>

    <button
      class="synchronic-code"
      type="button"
      :aria-label="`查看 GF 內在女神 ${props.goddessForce.name}詳情`"
      @click="selectKin(props.goddessForce, 'GF · 內在女神', '由五方神諭的 Kin 合成，提供當日隱性整合力量的探索方向。')"
    >
      <img
        :src="props.goddessForce.seal.glyphPath"
        alt=""
        width="600"
        height="600"
        aria-hidden="true"
      >
      <div>
        <p class="data-label">GF · 內在女神</p>
        <strong>K{{ props.goddessForce.number }}</strong>
        <small>{{ props.goddessForce.name }}</small>
      </div>
    </button>

    <button
      class="synchronic-code"
      type="button"
      :aria-label="`查看生命波符 ${props.wave.rootKin.name}詳情`"
      @click="selectKin(props.wave.rootKin, '生命波符', `目前位於${props.wave.seal.name}波符第 ${props.wave.currentTone} 日。`)"
    >
      <img
        :src="props.wave.seal.glyphPath"
        alt=""
        width="600"
        height="600"
        aria-hidden="true"
      >
      <div>
        <p class="data-label">生命波符</p>
        <strong>K{{ props.wave.startKin }}</strong>
        <small>{{ props.wave.seal.name }}波符</small>
      </div>
    </button>
  </section>
</template>
