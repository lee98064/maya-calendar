import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import OracleCompass from '~/components/OracleCompass.vue'
import SynchronicCodes from '~/components/SynchronicCodes.vue'
import WaveSpellTrack from '~/components/WaveSpellTrack.vue'
import { calculateMayaDay } from '~/utils/dreamspell'
import type { DateKey } from '~/types/dreamspell'

const mayaDay = calculateMayaDay('2026-08-04' as DateKey)

describe('calendar components', () => {
  it('renders all five oracle positions in their fixed roles', () => {
    const wrapper = mount(OracleCompass, { props: { day: mayaDay } })

    expect(wrapper.findAll('article')).toHaveLength(5)
    expect(wrapper.get('.oracle-card--guide').text()).toContain('引導')
    expect(wrapper.get('.oracle-card--guide').text()).toContain('白巫師')
    expect(wrapper.get('.oracle-card--support').text()).toContain('黃星星')
    expect(wrapper.get('.oracle-card--destiny').text()).toContain('K238')
    expect(wrapper.get('.oracle-card--destiny').text()).toContain('白鏡')
    expect(wrapper.findAll('.oracle-card__tone')).toHaveLength(5)
    expect(wrapper.get('.oracle-card--destiny .oracle-card__tone').attributes('src'))
      .toBe('./tones/tone-04.svg')
    expect(wrapper.get('.oracle-card--destiny .oracle-card__seal').findAll('img')[0]?.classes())
      .toContain('oracle-card__tone')
    expect(wrapper.get('.oracle-card--challenge').text()).toContain('紅龍')
    expect(wrapper.get('.oracle-card--hidden').text()).toContain('藍夜')
  })

  it('renders a 13-step wavespell with the current tone selected', () => {
    const wrapper = mount(WaveSpellTrack, { props: { wave: mayaDay.waveSpell } })
    const steps = wrapper.findAll('.wavespell-track li')

    expect(steps).toHaveLength(13)
    expect(wrapper.get('[aria-current="step"]').text()).toContain('4')
    expect(wrapper.text()).toContain('藍鷹波符')
    expect(wrapper.text()).toContain('生命波符')
  })

  it('renders PSI, Goddess Force and life wavespell as compact codes', () => {
    const wrapper = mount(SynchronicCodes, {
      props: {
        psi: mayaDay.psiKin,
        goddessForce: mayaDay.goddessForce,
        wave: mayaDay.waveSpell,
      },
    })

    expect(wrapper.text()).toContain('PSI')
    expect(wrapper.text()).toContain('K5')
    expect(wrapper.text()).toContain('GF · 內在女神')
    expect(wrapper.text()).toContain('生命波符')
  })
})
