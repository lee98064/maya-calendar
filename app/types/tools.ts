import type { DateKey, KinSummary, SealColor } from '~/types/dreamspell'

export type AppView = 'today' | 'moon' | 'kin260' | 'castles' | 'profiles' | 'group' | 'years52'

export interface MoonDefinition {
  number: number
  name: string
  animal: string
  power: string
  action: string
  essence: string
}

export interface MoonMatrixDay {
  number: number
  week: number
  plasma: number
  dates: readonly DateKey[]
  kin: KinSummary
}

export interface MoonMatrix {
  yearStart: DateKey
  moon: MoonDefinition
  days: readonly MoonMatrixDay[]
}

export type CastleColor = SealColor | 'green'

export interface CastleDefinition {
  number: number
  name: string
  direction: string
  purpose: string
  color: CastleColor
  startKin: number
  endKin: number
  waveStarts: readonly [number, number, number, number]
}

export interface CastleWave {
  number: number
  root: KinSummary
  members: readonly KinSummary[]
}

export interface BirthProfile {
  id: string
  name: string
  date: DateKey
}

export interface GroupKinResult {
  total: number
  kin: KinSummary
  members: readonly KinSummary[]
}

export interface YearCyclePosition {
  age: number
  year: number
  kin: KinSummary
  isCurrent: boolean
}

export interface YearCycle {
  birthDate: DateKey
  birthKin: KinSummary
  currentAge: number | null
  cycleAge: number | null
  positions: readonly YearCyclePosition[]
}
