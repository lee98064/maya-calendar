import { kin as createKin } from '@oshimishi/dreamspell-math'
import { getSeal, getTone, ORACLE_LABELS } from '~/data/dreamspell'
import { ORACLE_ROLE_DETAILS } from '~/data/interpretations'
import { PSI_KIN_BY_MOON } from '~/data/psi'
import type {
  DateKey,
  KinSummary,
  MayaDay,
  MoonDate,
  OraclePosition,
  OracleRole,
  SpecialDay,
} from '~/types/dreamspell'

type LibraryKin = ReturnType<typeof createKin>

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/
const DAY_IN_MS = 86_400_000
const DREAMSPELL_ANCHOR_YEAR = 2018
const DREAMSPELL_ANCHOR_DAY = 39
const NON_LEAP_MONTH_STARTS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334] as const

const pad = (value: number): string => String(value).padStart(2, '0')

const toDate = (year: number, month: number, day: number): Date => {
  const date = new Date(0)
  date.setHours(12, 0, 0, 0)
  date.setFullYear(year, month - 1, day)
  return date
}

const parseDateKey = (value: string): readonly [number, number, number] | null => {
  const match = DATE_KEY_PATTERN.exec(value)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = toDate(year, month, day)

  if (
    date.getFullYear() !== year
    || date.getMonth() !== month - 1
    || date.getDate() !== day
  ) {
    return null
  }

  return [year, month, day]
}

const toKinSummary = (value: LibraryKin): KinSummary => {
  const seal = getSeal(value.sign.number)
  const tone = getTone(value.tone.number)

  return {
    number: value.number,
    name: `${seal.colorName}${tone.name}的${seal.shortName}`,
    seal,
    tone,
    isGalacticPortal: value.isGalacticPortal,
    isMysticColumn: value.isMysticColumn,
  }
}

const normalizeKin = (value: number): number => ((value - 1) % 260 + 260) % 260 + 1

export const getKinSummary = (kinNumber: number): KinSummary => {
  if (!Number.isInteger(kinNumber)) throw new RangeError(`Invalid Kin number: ${kinNumber}`)
  return toKinSummary(createKin(normalizeKin(kinNumber)))
}

const getPsiKin = (moonDate: MoonDate): KinSummary | null => {
  if (moonDate.moon === null || moonDate.day === null) return null

  const kinNumber = PSI_KIN_BY_MOON[moonDate.moon - 1]?.[moonDate.day - 1]
  if (!kinNumber) return null

  return toKinSummary(createKin(kinNumber))
}

const makeOraclePosition = (
  role: OracleRole,
  value: LibraryKin,
): OraclePosition => ({
  role,
  label: ORACLE_LABELS[role],
  kin: toKinSummary(value),
  details: ORACLE_ROLE_DETAILS[role],
})

const getSpecialDay = (year: number, month: number, day: number): SpecialDay => {
  if (month === 7 && day === 25) return 'day-out-of-time'
  if (month === 2 && day === 29) return 'leap-day'
  return null
}

const getNoLeapDayOfYear = (month: number, day: number): number => {
  if (month === 2 && day === 29) return 59
  return NON_LEAP_MONTH_STARTS[month - 1]! + day
}

const getKinForDate = (year: number, month: number, day: number): LibraryKin => {
  const dayNumber = (
    (year - DREAMSPELL_ANCHOR_YEAR) * 365
    + getNoLeapDayOfYear(month, day)
    - DREAMSPELL_ANCHOR_DAY
    + 1
  )
  const kinNumber = ((dayNumber - 1) % 260 + 260) % 260 + 1
  return createKin(kinNumber)
}

const toUtcDate = (year: number, month: number, day: number): Date => {
  const date = new Date(0)
  date.setUTCHours(0, 0, 0, 0)
  date.setUTCFullYear(year, month - 1, day)
  return date
}

const isLeapYear = (year: number): boolean => (
  year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
)

const getMoonPlacement = (year: number, month: number, day: number) => {
  const startsThisYear = month > 7 || (month === 7 && day >= 26)
  const moonYear = startsThisYear ? year : year - 1
  let dayOfYear = Math.round(
    (toUtcDate(year, month, day).getTime() - toUtcDate(moonYear, 7, 26).getTime()) / DAY_IN_MS,
  )

  if (isLeapYear(year) && dayOfYear >= 218) dayOfYear -= 1

  const moon = Math.floor(dayOfYear / 28) + 1
  const moonDay = (dayOfYear % 28) + 1
  const dayOfWeek = moonDay % 7 || 7

  return {
    moon,
    day: moonDay,
    week: Math.floor((moonDay - 1) / 7) + 1,
    plasma: dayOfWeek,
    yearKin: getKinForDate(moonYear, 7, 26),
  }
}

const getMoonDate = (
  specialDay: SpecialDay,
  placement: ReturnType<typeof getMoonPlacement>,
): MoonDate => {
  if (specialDay === 'day-out-of-time') {
    return {
      moon: null,
      day: null,
      week: null,
      plasma: null,
      label: '時間之外日',
    }
  }

  return {
    moon: placement.moon,
    day: placement.day,
    week: placement.week,
    plasma: placement.plasma,
    label: `第 ${placement.moon} 月 · 第 ${placement.day} 日`,
  }
}

export const isValidDateKey = (value: unknown): value is DateKey => (
  typeof value === 'string' && parseDateKey(value) !== null
)

export const toDateKey = (date: Date): DateKey => (
  `${String(date.getFullYear()).padStart(4, '0')}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` as DateKey
)

export const todayDateKey = (): DateKey => toDateKey(new Date())

export const shiftDate = (dateKey: DateKey, days: number): DateKey => {
  const parsed = parseDateKey(dateKey)
  if (!parsed) throw new RangeError(`Invalid date key: ${dateKey}`)

  const date = toDate(...parsed)
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}

export const calculateMayaDay = (dateKey: DateKey): MayaDay => {
  const parsed = parseDateKey(dateKey)
  if (!parsed) throw new RangeError(`Invalid date key: ${dateKey}`)

  const [year, month, day] = parsed
  const sourceKin = getKinForDate(year, month, day)
  const sourceOracle = sourceKin.getOracle()
  const specialDay = getSpecialDay(year, month, day)
  const moonPlacement = getMoonPlacement(year, month, day)
  const moonDate = getMoonDate(specialDay, moonPlacement)
  const waveStart = ((sourceKin.number - sourceKin.tone.number + 260) % 260) + 1
  const waveMembers = Array.from(
    { length: 13 },
    (_, index) => ((waveStart + index - 1) % 260) + 1,
  )
  const wavePositions = waveMembers.map((kinNumber, index) => {
    const kin = toKinSummary(createKin(kinNumber))

    return {
      number: index + 1,
      kin,
      question: kin.tone.details.question,
      isCurrent: index + 1 === sourceKin.tone.number,
    }
  })

  const oracle = {
    guide: makeOraclePosition('guide', sourceOracle.driver),
    // The library names these relations from the opposite side of the oracle layout.
    support: makeOraclePosition('support', sourceOracle.antipod),
    destiny: makeOraclePosition('destiny', sourceKin),
    challenge: makeOraclePosition('challenge', sourceOracle.analog),
    hidden: makeOraclePosition('hidden', sourceOracle.occult),
  } satisfies Record<OracleRole, OraclePosition>

  const goddessForceNumber = normalizeKin(
    Object.values(oracle).reduce((sum, position) => sum + position.kin.number, 0),
  )

  return {
    date: dateKey,
    kin: toKinSummary(sourceKin),
    oracle,
    psiKin: getPsiKin(moonDate),
    goddessForce: toKinSummary(createKin(goddessForceNumber)),
    waveSpell: {
      seal: getSeal(sourceKin.waveSpell.number),
      startKin: waveStart,
      currentTone: sourceKin.tone.number,
      members: waveMembers,
      rootKin: toKinSummary(createKin(waveStart)),
      positions: wavePositions,
    },
    moonDate,
    yearKin: toKinSummary(moonPlacement.yearKin),
    specialDay,
  }
}
