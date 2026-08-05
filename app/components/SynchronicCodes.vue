<script setup lang="ts">
import type { KinSummary, WaveSpell } from '~/types/dreamspell'

const props = defineProps<{
  psi: KinSummary | null
  goddessForce: KinSummary
  wave: WaveSpell
}>()
</script>

<template>
  <section class="synchronic-codes" aria-label="同步印記">
    <article class="synchronic-code">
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
    </article>

    <article class="synchronic-code">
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
    </article>

    <article class="synchronic-code">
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
    </article>
  </section>
</template>
