<script setup lang="ts">
import type {
  KinDetailSelection,
  MayaDay,
  OraclePosition,
  OracleRole,
} from '~/types/dreamspell'

const props = defineProps<{
  day: MayaDay
}>()

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const positions: readonly OracleRole[] = ['guide', 'support', 'destiny', 'challenge', 'hidden']

const positionClass = (position: OraclePosition): string[] => [
  'oracle-card',
  `oracle-card--${position.role}`,
  `seal-color--${position.kin.seal.color}`,
]

const selectPosition = (position: OraclePosition): void => {
  emit('select', {
    kin: position.kin,
    focus: 'kin',
    context: {
      title: `五方神諭 · ${position.label}`,
      description: `${position.details.function}。${position.details.relationship}`,
      question: position.details.reflection,
    },
  })
}
</script>

<template>
  <Transition name="kin-change" mode="out-in">
    <section
      :key="props.day.date"
      class="oracle-compass"
      aria-label="五方神諭"
    >
      <button
        v-for="role in positions"
        :key="role"
        :class="positionClass(props.day.oracle[role])"
        type="button"
        :aria-label="`查看${props.day.oracle[role].label} ${props.day.oracle[role].kin.name}詳情`"
        @click="selectPosition(props.day.oracle[role])"
      >
        <div class="oracle-card__meta">
          <span>{{ props.day.oracle[role].label }}</span>
          <span v-if="role === 'destiny'" class="oracle-card__kin">
            K{{ props.day.oracle[role].kin.number }}
          </span>
        </div>

        <div class="oracle-card__glyph">
          <div class="oracle-card__seal">
            <img
              class="oracle-card__tone"
              :src="props.day.oracle[role].kin.tone.glyphPath"
              alt=""
              width="600"
              height="230"
              aria-hidden="true"
            >
            <img
              class="oracle-card__seal-image"
              :src="props.day.oracle[role].kin.seal.glyphPath"
              alt=""
              width="600"
              height="600"
              aria-hidden="true"
            >
          </div>
        </div>

        <strong>{{ props.day.oracle[role].kin.seal.name }}</strong>
      </button>
    </section>
  </Transition>
</template>
