import { calculateMayaDay, isValidDateKey, shiftDate, todayDateKey } from '~/utils/dreamspell'
import type { DateKey } from '~/types/dreamspell'

export const useSelectedDate = () => {
  const route = useRoute()
  const router = useRouter()

  const selectedDate = ref<DateKey>(
    isValidDateKey(route.query.date) ? route.query.date : todayDateKey(),
  )

  const mayaDay = computed(() => calculateMayaDay(selectedDate.value))
  const isToday = computed(() => selectedDate.value === todayDateKey())

  const setDate = async (value: string): Promise<void> => {
    if (!isValidDateKey(value)) return

    selectedDate.value = value
    await router.replace({
      query: {
        ...route.query,
        date: value,
      },
    })
  }

  const moveDate = (days: number): Promise<void> => setDate(shiftDate(selectedDate.value, days))
  const goToday = (): Promise<void> => setDate(todayDateKey())

  watch(
    () => route.query.date,
    (value) => {
      if (isValidDateKey(value) && value !== selectedDate.value) {
        selectedDate.value = value
      }
    },
  )

  onMounted(() => {
    if (!isValidDateKey(route.query.date)) {
      void router.replace({ query: { ...route.query, date: selectedDate.value } })
    }
  })

  return {
    selectedDate: readonly(selectedDate),
    mayaDay,
    isToday,
    setDate,
    moveDate,
    goToday,
  }
}

