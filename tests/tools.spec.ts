import { describe, expect, it } from 'vitest'
import { CASTLE_DEFINITIONS } from '~/data/cycles'
import { getCastleWaves, getGroupKin, getKinMatrix, getMoonMatrix, getYearCycle } from '~/utils/tools'
import type { DateKey } from '~/types/dreamspell'

const date = (value: string): DateKey => value as DateKey

describe('Dreamspell tools', () => {
  it('builds five contiguous castles with four complete waves each', () => {
    expect(CASTLE_DEFINITIONS).toHaveLength(5)
    expect(CASTLE_DEFINITIONS.map(castle => [castle.startKin, castle.endKin]))
      .toEqual([[1, 52], [53, 104], [105, 156], [157, 208], [209, 260]])

    for (const castle of CASTLE_DEFINITIONS) {
      const waves = getCastleWaves(castle.number)
      expect(waves).toHaveLength(4)
      expect(waves.map(wave => wave.root.number)).toEqual(castle.waveStarts)
      expect(waves.flatMap(wave => wave.members).map(kin => kin.number))
        .toEqual(Array.from({ length: 52 }, (_, index) => castle.startKin + index))
    }
  })

  it('builds a unique 20 by 13 Kin matrix', () => {
    const matrix = getKinMatrix()
    const cells = matrix.flat()

    expect(matrix).toHaveLength(20)
    expect(matrix.every(row => row.length === 13)).toBe(true)
    expect(cells).toHaveLength(260)
    expect(new Set(cells.map(kin => kin.number)).size).toBe(260)
    expect(matrix[17]?.[3]?.number).toBe(238)
  })

  it('normalizes summed group Kin into one 260-day cycle', () => {
    expect(getGroupKin([238, 239]).total).toBe(477)
    expect(getGroupKin([238, 239]).kin.number).toBe(217)
    expect(getGroupKin([260, 260]).kin.number).toBe(260)
    expect(() => getGroupKin([])).toThrow(RangeError)
  })

  it('returns to the birth Kin after 52 annual steps', () => {
    const cycle = getYearCycle(date('2003-01-31'), date('2026-08-09'))

    expect(cycle.birthKin.number).toBe(238)
    expect(cycle.currentAge).toBe(23)
    expect(cycle.cycleAge).toBe(23)
    expect(cycle.positions).toHaveLength(52)
    expect(cycle.positions[0]?.kin.number).toBe(238)
    expect(((cycle.birthKin.number - 1 + 52 * 105) % 260) + 1).toBe(238)
  })

  it('builds 28-day Moon matrices and shares leap day with February 28', () => {
    const matrix = getMoonMatrix(date('2024-02-29'))
    const selected = matrix.days.find(day => day.dates.includes(date('2024-02-29')))

    expect(matrix.days).toHaveLength(28)
    expect(matrix.moon.number).toBe(8)
    expect(selected?.dates).toEqual([date('2024-02-28'), date('2024-02-29')])
    expect(selected?.kin.number).toBe(131)
    expect(new Set(matrix.days.map(day => day.number)).size).toBe(28)
  })

  it('keeps July 25 outside the matrix and July 26 at Moon 1 day 1', () => {
    const outside = getMoonMatrix(date('2026-07-25'))
    const newYear = getMoonMatrix(date('2026-07-26'))

    expect(outside.moon.number).toBe(13)
    expect(outside.days.some(day => day.dates.includes(date('2026-07-25')))).toBe(false)
    expect(newYear.moon.number).toBe(1)
    expect(newYear.days[0]?.dates).toEqual([date('2026-07-26')])
  })
})
