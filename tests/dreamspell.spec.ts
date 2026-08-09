import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { GALACTIC_TONES, RADIAL_PLASMAS, SOLAR_SEALS } from '~/data/dreamspell'
import {
  ORACLE_ROLE_DETAILS,
  SEAL_DETAILS,
  TONE_DETAILS,
} from '~/data/interpretations'
import { PSI_KIN_BY_MOON } from '~/data/psi'
import {
  calculateMayaDay,
  isValidDateKey,
  shiftDate,
} from '~/utils/dreamspell'
import type { DateKey } from '~/types/dreamspell'

const date = (value: string): DateKey => value as DateKey

describe('Dreamspell adapter', () => {
  it('contains complete and uniquely indexed interpretation data', () => {
    expect(SOLAR_SEALS).toHaveLength(20)
    expect(GALACTIC_TONES).toHaveLength(13)
    expect(SEAL_DETAILS).toHaveLength(20)
    expect(TONE_DETAILS).toHaveLength(13)
    expect(Object.keys(ORACLE_ROLE_DETAILS)).toHaveLength(5)
    expect(new Set(SOLAR_SEALS.map(seal => seal.number)).size).toBe(20)
    expect(new Set(GALACTIC_TONES.map(tone => tone.number)).size).toBe(13)

    for (const seal of SOLAR_SEALS) {
      expect([
        seal.power,
        seal.action,
        seal.essence,
        seal.details.mayanName,
        seal.details.chakra,
        seal.details.bodyPart,
        seal.details.musicalNote,
        seal.details.clan,
        seal.details.earthFamily,
        seal.details.familyRole,
        seal.details.familyMission,
        seal.details.overview,
        seal.details.gift,
        seal.details.shadow,
        seal.details.growth,
        seal.details.reflection,
      ].every(Boolean)).toBe(true)
      expect(seal.details.qualities.length).toBeGreaterThan(0)
    }

    for (const tone of GALACTIC_TONES) {
      expect([
        tone.power,
        tone.action,
        tone.essence,
        tone.details.mayanName,
        tone.details.function,
        tone.details.bodyJoint,
        tone.details.overview,
        tone.details.shadow,
        tone.details.practice,
        tone.details.question,
      ].every(Boolean)).toBe(true)
      expect(tone.details.qualities.length).toBeGreaterThan(0)
    }

    for (const details of Object.values(ORACLE_ROLE_DETAILS)) {
      expect([
        details.role,
        details.label,
        details.function,
        details.relationship,
        details.reflection,
      ].every(Boolean)).toBe(true)
    }
  })

  it('maps all seven radial plasmas to local SVG icons', () => {
    expect(RADIAL_PLASMAS).toHaveLength(7)
    expect(RADIAL_PLASMAS.map(plasma => plasma.name))
      .toEqual(['Dali', 'Seli', 'Gamma', 'Kali', 'Alpha', 'Limi', 'Silio'])
    expect(new Set(RADIAL_PLASMAS.map(plasma => plasma.number)).size).toBe(7)

    for (const plasma of RADIAL_PLASMAS) {
      const relativePath = plasma.glyphPath.replace(/^\.\//, '')
      expect(readFileSync(resolve(process.cwd(), 'public', relativePath), 'utf8'))
        .toContain('<svg')
    }
  })

  it('calculates the verified oracle for 2026-08-04', () => {
    const result = calculateMayaDay(date('2026-08-04'))

    expect(result.kin.number).toBe(238)
    expect(result.kin.name).toBe('白色自我存在的鏡')
    expect(result.oracle.guide.kin.seal.name).toBe('白巫師')
    expect(result.oracle.support.kin.seal.name).toBe('黃星星')
    expect(result.oracle.challenge.kin.seal.name).toBe('紅龍')
    expect(result.oracle.hidden.kin.seal.name).toBe('藍夜')
    expect(result.waveSpell.startKin).toBe(235)
    expect(result.waveSpell.members[3]).toBe(238)
    expect(result.kin.seal.details.mayanName).toBe('Etznab')
    expect(result.kin.tone.details.mayanName).toBe('Kan')
    expect(result.oracle.guide.details).toBe(ORACLE_ROLE_DETAILS.guide)
    expect(result.oracle.support.details).toBe(ORACLE_ROLE_DETAILS.support)
    expect(result.oracle.destiny.details).toBe(ORACLE_ROLE_DETAILS.destiny)
    expect(result.oracle.challenge.details).toBe(ORACLE_ROLE_DETAILS.challenge)
    expect(result.oracle.hidden.details).toBe(ORACLE_ROLE_DETAILS.hidden)
    expect(result.waveSpell.positions).toHaveLength(13)
    expect(result.waveSpell.positions.map(position => position.kin.number))
      .toEqual(result.waveSpell.members)
    expect(result.waveSpell.positions[3]?.isCurrent).toBe(true)
    expect(result.waveSpell.positions[3]?.question).toBe('我應採取什麼形式？')
    expect(result.waveSpell.rootKin.number).toBe(235)
  })

  it('wraps from kin 260 to kin 1', () => {
    expect(calculateMayaDay(date('2010-12-24')).kin.number).toBe(260)
    expect(calculateMayaDay(date('2010-12-25')).kin.number).toBe(1)
  })

  it('calculates PSI from the fixed 13 Moon date position', () => {
    expect(calculateMayaDay(date('2026-07-26')).psiKin?.number).toBe(1)
    expect(calculateMayaDay(date('2026-07-27')).psiKin?.number).toBe(1)
    expect(calculateMayaDay(date('2026-07-28')).psiKin?.number).toBe(1)
    expect(calculateMayaDay(date('2026-07-29')).psiKin?.number).toBe(20)
    expect(calculateMayaDay(date('2026-07-30')).psiKin?.number).toBe(20)
    expect(calculateMayaDay(date('2025-08-04')).psiKin?.number).toBe(5)
    expect(calculateMayaDay(date('2026-08-04')).psiKin?.number).toBe(5)
  })

  it('contains a complete PSI lookup for all 364 moon dates', () => {
    expect(PSI_KIN_BY_MOON).toHaveLength(13)

    for (const moon of PSI_KIN_BY_MOON) {
      expect(moon).toHaveLength(28)
      for (const kinNumber of moon) {
        expect(kinNumber).toBeGreaterThanOrEqual(1)
        expect(kinNumber).toBeLessThanOrEqual(260)
      }
    }
  })

  it('calculates Goddess Force from every oracle position exactly once', () => {
    const result = calculateMayaDay(date('2018-07-08'))
    const oracleTotal = Object.values(result.oracle)
      .reduce((sum, position) => sum + position.kin.number, 0)
    const expected = ((oracleTotal - 1) % 260) + 1

    expect(result.kin.number).toBe(151)
    expect(result.goddessForce.number).toBe(25)
    expect(result.goddessForce.number).toBe(expected)
  })

  it('keeps White Mirror and Blue Storm in the correct order', () => {
    const mirror = calculateMayaDay(date('2003-01-31'))
    const storm = calculateMayaDay(date('2003-02-01'))

    expect(mirror.kin.number).toBe(238)
    expect(mirror.kin.seal.name).toBe('白鏡')
    expect(mirror.kin.seal.glyphPath).toBe('./glyphs/seal-19.svg')
    expect(storm.kin.number).toBe(239)
    expect(storm.kin.seal.name).toBe('藍風暴')
    expect(storm.kin.seal.glyphPath).toBe('./glyphs/seal-18.svg')
    expect(storm.kin.tone.glyphPath).toBe('./tones/tone-05.svg')
  })

  it('maps every seal to an SVG with the expected color', () => {
    const fills = {
      red: '#ef7b79',
      white: '#fff',
      blue: '#a2d5e0',
      yellow: '#ffea4e',
    } as const

    for (const seal of SOLAR_SEALS) {
      const relativePath = seal.glyphPath.replace(/^\.\//, '')
      const glyph = readFileSync(resolve(process.cwd(), 'public', relativePath), 'utf8')
      expect(glyph, seal.name).toContain(`fill:${fills[seal.color]}`)
    }
  })

  it('keeps leap day aligned with the library convention', () => {
    const feb28 = calculateMayaDay(date('2020-02-28'))
    const feb29 = calculateMayaDay(date('2020-02-29'))
    const march1 = calculateMayaDay(date('2020-03-01'))

    expect(feb29.kin.number).toBe(feb28.kin.number)
    expect(feb29.moonDate).toEqual(feb28.moonDate)
    expect(feb29.specialDay).toBe('leap-day')
    expect(march1.kin.number).toBe(((feb29.kin.number % 260) + 1))
  })

  it('marks the day out of time and starts the new year on July 26', () => {
    const july25 = calculateMayaDay(date('2026-07-25'))
    const july26 = calculateMayaDay(date('2026-07-26'))

    expect(july25.specialDay).toBe('day-out-of-time')
    expect(july25.moonDate.label).toBe('時間之外日')
    expect(july25.moonDate.moon).toBeNull()
    expect(july25.psiKin).toBeNull()
    expect(july26.moonDate.label).toBe('第 1 月 · 第 1 日')
    expect(july26.psiKin?.number).toBe(1)
  })

  it('validates and shifts calendar-only dates', () => {
    expect(isValidDateKey('2026-08-04')).toBe(true)
    expect(isValidDateKey('2026-02-29')).toBe(false)
    expect(isValidDateKey('not-a-date')).toBe(false)
    expect(shiftDate(date('2026-12-31'), 1)).toBe('2027-01-01')
    expect(shiftDate(date('2024-02-28'), 1)).toBe('2024-02-29')
  })

  it('keeps every day in a full cycle within valid ranges', () => {
    let cursor = date('2025-01-01')

    for (let index = 0; index < 260; index += 1) {
      const result = calculateMayaDay(cursor)

      expect(result.kin.number).toBeGreaterThanOrEqual(1)
      expect(result.kin.number).toBeLessThanOrEqual(260)
      expect(result.kin.seal.number).toBeGreaterThanOrEqual(1)
      expect(result.kin.seal.number).toBeLessThanOrEqual(20)
      expect(result.kin.tone.number).toBeGreaterThanOrEqual(1)
      expect(result.kin.tone.number).toBeLessThanOrEqual(13)
      expect(result.waveSpell.members).toHaveLength(13)
      expect(result.waveSpell.positions).toHaveLength(13)
      expect(result.waveSpell.positions.filter(position => position.isCurrent)).toHaveLength(1)
      expect(result.waveSpell.positions[result.waveSpell.currentTone - 1]?.kin.number)
        .toBe(result.kin.number)
      expect(result.goddessForce.number).toBeGreaterThanOrEqual(1)
      expect(result.goddessForce.number).toBeLessThanOrEqual(260)

      cursor = shiftDate(cursor, 1)
    }
  })
})
