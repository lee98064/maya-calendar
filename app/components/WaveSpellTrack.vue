<script setup lang="ts">
import type { KinDetailSelection, WaveSpell, WaveSpellPosition } from '~/types/dreamspell'

const props = defineProps<{
  wave: WaveSpell
}>()

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const selectPosition = (position: WaveSpellPosition): void => {
  emit('select', {
    kin: position.kin,
    focus: 'kin',
    context: {
      title: `波符第 ${position.number} 日`,
      description: `${props.wave.seal.name}波符中的${position.kin.tone.name}調性位置。`,
      question: position.question,
    },
  })
}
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
        v-for="position in props.wave.positions"
        :key="position.number"
        :class="{ 'is-current': position.isCurrent }"
      >
        <button
          type="button"
          :aria-label="`查看波符第 ${position.number} 日，${position.kin.name}`"
          :aria-current="position.isCurrent ? 'step' : undefined"
          @click="selectPosition(position)"
        >
          <span class="wavespell-track__glyphs" aria-hidden="true">
            <img
              class="wavespell-track__tone"
              :src="position.kin.tone.glyphPath"
              alt=""
              width="600"
              height="230"
            >
            <img
              class="wavespell-track__seal"
              :src="position.kin.seal.glyphPath"
              alt=""
              width="600"
              height="600"
            >
          </span>
          <b>{{ position.number }}</b>
          <small>K{{ position.kin.number }}</small>
        </button>
      </li>
    </ol>
  </section>
</template>
