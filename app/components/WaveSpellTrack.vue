<script setup lang="ts">
import type { WaveSpell } from '~/types/dreamspell'

const props = defineProps<{
  wave: WaveSpell
}>()
</script>

<template>
  <section class="data-section" aria-labelledby="wavespell-title">
    <div class="section-heading">
      <div>
        <p class="data-label">生命波符 · 13 日旅程</p>
        <h2 id="wavespell-title">{{ props.wave.seal.name }}波符</h2>
      </div>
      <p class="section-value">
        第 {{ props.wave.currentTone }} 日
      </p>
    </div>

    <ol class="wavespell-track" aria-label="波符進度">
      <li
        v-for="(kinNumber, index) in props.wave.members"
        :key="kinNumber"
        :class="{ 'is-current': index + 1 === props.wave.currentTone }"
        :aria-current="index + 1 === props.wave.currentTone ? 'step' : undefined"
      >
        <span>{{ index + 1 }}</span>
        <small>K{{ kinNumber }}</small>
      </li>
    </ol>
  </section>
</template>
