<script setup lang="ts">
import type { SolarSeal } from '~/types/dreamspell'

const props = defineProps<{
  seal: SolarSeal
}>()
</script>

<template>
  <section class="detail-section" aria-labelledby="seal-detail-title">
    <div class="detail-section__heading">
      <p class="data-label">太陽圖騰 · {{ props.seal.details.mayanName }}</p>
      <h3 id="seal-detail-title">{{ props.seal.name }}</h3>
    </div>

    <p class="detail-section__lead">{{ props.seal.details.overview }}</p>

    <dl class="detail-rows">
      <div>
        <dt>力量</dt>
        <dd>{{ props.seal.power }}</dd>
      </div>
      <div>
        <dt>行動</dt>
        <dd>{{ props.seal.action }}</dd>
      </div>
      <div>
        <dt>本質</dt>
        <dd>{{ props.seal.essence }}</dd>
      </div>
      <div>
        <dt>核心特質</dt>
        <dd>{{ props.seal.details.qualities.join(' · ') }}</dd>
      </div>
      <div>
        <dt>脈輪</dt>
        <dd>{{ props.seal.details.chakra }}</dd>
      </div>
      <div>
        <dt>身體部位</dt>
        <dd>{{ props.seal.details.bodyPart }}</dd>
      </div>
      <div>
        <dt>音階</dt>
        <dd>{{ props.seal.details.musicalNote }}</dd>
      </div>
      <div>
        <dt>氏族</dt>
        <dd>{{ props.seal.details.clan }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>地球家族</dt>
        <dd>{{ props.seal.details.earthFamily }} · {{ props.seal.details.familyRole }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>家族使命</dt>
        <dd>{{ props.seal.details.familyMission }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>天賦</dt>
        <dd>{{ props.seal.details.gift }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>陰影提醒</dt>
        <dd>{{ props.seal.details.shadow }}</dd>
      </div>
      <div class="detail-rows__wide">
        <dt>成長方向</dt>
        <dd>{{ props.seal.details.growth }}</dd>
      </div>
    </dl>

    <blockquote class="detail-question">
      <span>反思</span>
      <p>{{ props.seal.details.reflection }}</p>
    </blockquote>
  </section>
</template>
