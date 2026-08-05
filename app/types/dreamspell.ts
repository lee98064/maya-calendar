export type DateKey = `${number}-${number}-${number}`

export type SealColor = 'red' | 'white' | 'blue' | 'yellow'

export type OracleRole = 'guide' | 'support' | 'destiny' | 'challenge' | 'hidden'

export interface SolarSeal {
  number: number
  name: string
  shortName: string
  color: SealColor
  colorName: string
  keywords: readonly [string, string, string]
  glyphPath: string
}

export interface GalacticTone {
  number: number
  name: string
  action: string
  power: string
  essence: string
  glyphPath: string
}

export interface KinSummary {
  number: number
  name: string
  seal: SolarSeal
  tone: GalacticTone
  isGalacticPortal: boolean
  isMysticColumn: boolean
}

export interface OraclePosition {
  role: OracleRole
  label: string
  kin: KinSummary
}

export interface MoonDate {
  moon: number | null
  day: number | null
  week: number | null
  plasma: number | null
  label: string
}

export interface WaveSpell {
  seal: SolarSeal
  startKin: number
  currentTone: number
  members: readonly number[]
}

export type SpecialDay = 'day-out-of-time' | 'leap-day' | null

export interface MayaDay {
  date: DateKey
  kin: KinSummary
  oracle: Readonly<Record<OracleRole, OraclePosition>>
  psiKin: KinSummary | null
  goddessForce: KinSummary
  waveSpell: WaveSpell
  moonDate: MoonDate
  yearKin: KinSummary
  specialDay: SpecialDay
}
