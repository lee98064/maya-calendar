import { CASTLE_DEFINITIONS, MOON_DEFINITIONS } from '~/data/cycles'
import { calculateMayaDay, getKinSummary, isValidDateKey, shiftDate } from '~/utils/dreamspell'
import type { DateKey, KinSummary } from '~/types/dreamspell'
import type {
  CastleWave,
  GroupKinResult,
  MoonMatrix,
  MoonMatrixDay,
  YearCycle,
} from '~/types/tools'

const normalizeKinNumber = (value: number): number => ((value - 1) % 260 + 260) % 260 + 1

const parseDateParts = (date: DateKey): readonly [number, number, number] => {
  if (!isValidDateKey(date)) throw new RangeError(`Invalid date key: ${date}`)
  const [year, month, day] = date.split('-').map(Number)
  return [year!, month!, day!]
}

const isLeapYear = (year: number): boolean => (
  year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
)

const toYearStart = (date: DateKey): DateKey => {
  const [year, month, day] = parseDateParts(date)
  const startYear = month > 7 || (month === 7 && day >= 26) ? year : year - 1
  return `${String(startYear).padStart(4, '0')}-07-26` as DateKey
}

const addMatrixDays = (start: DateKey, days: number): DateKey => {
  let cursor = start

  for (let index = 0; index < days; index += 1) {
    cursor = shiftDate(cursor, 1)
    if (cursor.endsWith('-02-29')) cursor = shiftDate(cursor, 1)
  }

  return cursor
}

const getMatrixDates = (date: DateKey): readonly DateKey[] => {
  const next = shiftDate(date, 1)
  return next.endsWith('-02-29') ? [date, next] : [date]
}

export const getMoonMatrix = (date: DateKey, requestedMoon?: number): MoonMatrix => {
  const day = calculateMayaDay(date)
  const moonNumber = requestedMoon ?? day.moonDate.moon ?? 13
  const moon = MOON_DEFINITIONS[moonNumber - 1]
  if (!moon) throw new RangeError(`Invalid Moon number: ${moonNumber}`)

  const yearStart = toYearStart(date)
  const moonStart = addMatrixDays(yearStart, (moon.number - 1) * 28)
  const days: MoonMatrixDay[] = Array.from({ length: 28 }, (_, index) => {
    const canonicalDate = addMatrixDays(moonStart, index)
    return {
      number: index + 1,
      week: Math.floor(index / 7) + 1,
      plasma: (index % 7) + 1,
      dates: getMatrixDates(canonicalDate),
      kin: calculateMayaDay(canonicalDate).kin,
    }
  })

  return { yearStart, moon, days }
}

export const getKinMatrix = (): readonly (readonly KinSummary[])[] => {
  const rows: Array<Array<KinSummary | null>> = Array.from(
    { length: 20 },
    () => Array.from({ length: 13 }, () => null),
  )

  for (let number = 1; number <= 260; number += 1) {
    const kin = getKinSummary(number)
    rows[kin.seal.number - 1]![kin.tone.number - 1] = kin
  }

  return rows.map(row => row.map((kin) => {
    if (!kin) throw new Error('Incomplete Kin matrix')
    return kin
  }))
}

export const getCastleWaves = (castleNumber: number): readonly CastleWave[] => {
  const castle = CASTLE_DEFINITIONS[castleNumber - 1]
  if (!castle) throw new RangeError(`Invalid castle number: ${castleNumber}`)

  return castle.waveStarts.map((startKin, index) => ({
    number: index + 1,
    root: getKinSummary(startKin),
    members: Array.from({ length: 13 }, (_, offset) => getKinSummary(startKin + offset)),
  }))
}

export const getGroupKin = (kinNumbers: readonly number[]): GroupKinResult => {
  if (kinNumbers.length === 0) throw new RangeError('Group Kin requires at least one member')
  if (kinNumbers.some(number => !Number.isInteger(number) || number < 1 || number > 260)) {
    throw new RangeError('Group Kin members must be Kin 1 through 260')
  }

  const total = kinNumbers.reduce((sum, number) => sum + number, 0)
  return {
    total,
    kin: getKinSummary(normalizeKinNumber(total)),
    members: kinNumbers.map(getKinSummary),
  }
}

const getAge = (birthDate: DateKey, referenceDate: DateKey): number | null => {
  if (referenceDate < birthDate) return null

  const [birthYear, birthMonth, birthDay] = parseDateParts(birthDate)
  const [referenceYear] = parseDateParts(referenceDate)
  const birthMonthDay = `${String(birthMonth).padStart(2, '0')}-${String(birthDay).padStart(2, '0')}`
  const anniversary = birthMonthDay === '02-29' && !isLeapYear(referenceYear)
    ? '02-28'
    : birthMonthDay
  const beforeAnniversary = referenceDate.slice(5) < anniversary

  return referenceYear - birthYear - (beforeAnniversary ? 1 : 0)
}

export const getYearCycle = (birthDate: DateKey, referenceDate: DateKey): YearCycle => {
  const [birthYear] = parseDateParts(birthDate)
  parseDateParts(referenceDate)
  const birthKin = calculateMayaDay(birthDate).kin
  const currentAge = getAge(birthDate, referenceDate)
  const cycleAge = currentAge === null ? null : ((currentAge % 52) + 52) % 52

  return {
    birthDate,
    birthKin,
    currentAge,
    cycleAge,
    positions: Array.from({ length: 52 }, (_, age) => ({
      age,
      year: birthYear + age,
      kin: getKinSummary(birthKin.number + age * 105),
      isCurrent: cycleAge === age,
    })),
  }
}
