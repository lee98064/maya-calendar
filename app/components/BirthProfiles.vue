<script setup lang="ts">
import { Plus, Trash2 } from '@lucide/vue'
import { computed, ref } from 'vue'
import { calculateMayaDay } from '~/utils/dreamspell'
import type { DateKey, KinDetailSelection, KinSummary } from '~/types/dreamspell'

const props = defineProps<{
  selectedDate: DateKey
}>()

const emit = defineEmits<{
  select: [selection: KinDetailSelection]
}>()

const { profiles, addProfile, removeProfile } = useBirthProfiles()
const name = ref('')
const birthDate = ref<DateKey>(props.selectedDate)

const profileRows = computed(() => profiles.value.map(profile => ({
  profile,
  kin: calculateMayaDay(profile.date).kin,
})))

const submit = (): void => {
  const profile = addProfile(name.value, birthDate.value)
  if (!profile) return
  name.value = ''
}

const selectKin = (kin: KinSummary, profileName: string, date: DateKey): void => {
  emit('select', {
    kin,
    focus: 'kin',
    context: {
      title: `出生檔案 · ${profileName}`,
      description: date.replaceAll('-', '/'),
    },
  })
}
</script>

<template>
  <section class="tool-view" aria-labelledby="profiles-title">
    <div class="tool-heading">
      <div>
        <p class="data-label">本機儲存</p>
        <h2 id="profiles-title">出生檔案</h2>
      </div>
      <p class="section-value">{{ profiles.length }} 筆</p>
    </div>

    <form class="profile-form" @submit.prevent="submit">
      <label>
        <span>名稱</span>
        <input v-model="name" type="text" maxlength="30" autocomplete="off" required>
      </label>
      <label>
        <span>出生日期</span>
        <input v-model="birthDate" type="date" required>
      </label>
      <button class="command-button" type="submit">
        <Plus :size="18" :stroke-width="1.9" aria-hidden="true" />
        新增
      </button>
    </form>

    <div v-if="profileRows.length" class="profile-list" role="list">
      <article v-for="row in profileRows" :key="row.profile.id" class="profile-row" role="listitem">
        <button
          class="profile-row__main"
          type="button"
          :aria-label="`查看 ${row.profile.name}，Kin ${row.kin.number} ${row.kin.name}`"
          @click="selectKin(row.kin, row.profile.name, row.profile.date)"
        >
          <span class="profile-row__glyphs" aria-hidden="true">
            <img :src="row.kin.tone.glyphPath" alt="" width="600" height="230">
            <img :src="row.kin.seal.glyphPath" alt="" width="600" height="600">
          </span>
          <span class="profile-row__identity">
            <strong>{{ row.profile.name }}</strong>
            <small>{{ row.profile.date.replaceAll('-', '/') }}</small>
          </span>
          <span class="profile-row__kin">
            <strong>K{{ row.kin.number }}</strong>
            <small>{{ row.kin.name }}</small>
          </span>
        </button>
        <button
          class="icon-button profile-row__delete"
          type="button"
          title="刪除檔案"
          :aria-label="`刪除 ${row.profile.name}`"
          @click="removeProfile(row.profile.id)"
        >
          <Trash2 :size="18" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </article>
    </div>

    <p v-else class="tool-empty">尚無出生檔案</p>
  </section>
</template>
