<script setup lang="ts">
import type { GalacticTone } from '~/types/dreamspell'

const props = defineProps<{
  tone: GalacticTone
}>()
</script>

<template>
  <section class="detail-section" aria-labelledby="tone-detail-title">
    <div class="detail-section__heading">
      <p class="data-label">銀河調性 · {{ props.tone.details.mayanName }}</p>
      <h3 id="tone-detail-title">{{ props.tone.number }} · {{ props.tone.name }}</h3>
    </div>

    <p class="detail-section__lead">{{ props.tone.details.overview }}</p>

    <dl class="detail-rows">
      <div>
        <dt>力量</dt>
        <dd>{{ props.tone.power }}</dd>
      </div>
      <div>
        <dt>行動</dt>
        <dd>{{ props.tone.action }}</dd>
      </div>
      <div>
        <dt>本質</dt>
        <dd>{{ props.tone.essence }}</dd>
      </div>
      <div>
        <dt>功能</dt>
        <dd>{{ props.tone.details.function }}</dd>
      </div>
      <div>
        <dt>身體關節</dt>
        <dd>{{ props.tone.details.bodyJoint }}</dd>
      </div>
      <div>
        <dt>特質</dt>
        <dd>{{ props.tone.details.qualities.join(' · ') }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>陰影提醒</dt>
        <dd>{{ props.tone.details.shadow }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>實踐方式</dt>
        <dd>{{ props.tone.details.practice }}</dd>
      </div>
    </dl>

    <blockquote class="detail-question">
      <span>波符提問</span>
      <p>{{ props.tone.details.question }}</p>
    </blockquote>
  </section>
</template>
