export type DateKey = `${number}-${number}-${number}`

export type SealColor = 'red' | 'white' | 'blue' | 'yellow'

export type OracleRole = 'guide' | 'support' | 'destiny' | 'challenge' | 'hidden'

export interface SealDetails {
  mayanName: string
  chakra: string
  bodyPart: string
  musicalNote: string
  clan: string
  earthFamily: string
  familyRole: string
  familyMission: string
  qualities: readonly string[]
  overview: string
  gift: string
  shadow: string
  growth: string
  reflection: string
}

export interface ToneDetails {
  mayanName: string
  function: string
  bodyJoint: string
  qualities: readonly string[]
  overview: string
  shadow: string
  practice: string
  question: string
}

export interface OracleRoleDetails {
  role: OracleRole
  label: string
  function: string
  relationship: string
  reflection: string
}

export interface SolarSeal {
  number: number
  name: string
  shortName: string
  color: SealColor
  colorName: string
  power: string
  action: string
  essence: string
  keywords: readonly [string, string, string]
  glyphPath: string
  details: SealDetails
}

export interface GalacticTone {
  number: number
  name: string
  action: string
  power: string
  essence: string
  glyphPath: string
  details: ToneDetails
}

export interface RadialPlasma {
  number: number
  name: string
  color: SealColor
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
  details: OracleRoleDetails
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
  rootKin: KinSummary
  positions: readonly WaveSpellPosition[]
}

export interface WaveSpellPosition {
  number: number
  kin: KinSummary
  question: string
  isCurrent: boolean
}

export type KinDetailFocus = 'kin' | 'seal' | 'tone'

export interface KinDetailContext {
  title: string
  description?: string
  question?: string
}

export interface KinDetailSelection {
  kin: KinSummary
  focus: KinDetailFocus
  context: KinDetailContext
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
