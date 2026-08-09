import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import KinDetailDialog from '~/components/KinDetailDialog.vue'
import CastleOverview from '~/components/CastleOverview.vue'
import KinMatrix from '~/components/KinMatrix.vue'
import MoonMatrix from '~/components/MoonMatrix.vue'
import OracleCompass from '~/components/OracleCompass.vue'
import SynchronicCodes from '~/components/SynchronicCodes.vue'
import WaveSpellTrack from '~/components/WaveSpellTrack.vue'
import { calculateMayaDay } from '~/utils/dreamspell'
import type { DateKey, KinDetailSelection } from '~/types/dreamspell'

const mayaDay = calculateMayaDay('2026-08-04' as DateKey)

describe('calendar components', () => {
  it('renders all five oracle positions in their fixed roles', () => {
    const wrapper = mount(OracleCompass, { props: { day: mayaDay } })

    expect(wrapper.findAll('button.oracle-card')).toHaveLength(5)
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

  it('emits role-first detail data from an oracle position', async () => {
    const wrapper = mount(OracleCompass, { props: { day: mayaDay } })

    await wrapper.get('.oracle-card--guide').trigger('click')

    const selection = wrapper.emitted('select')?.[0]?.[0] as KinDetailSelection
    expect(selection.kin.seal.name).toBe('白巫師')
    expect(selection.context.title).toBe('五方神諭 · 引導')
    expect(selection.context.description).toContain('指出成長方向')
    expect(selection.context.question).toBeTruthy()
  })

  it('renders a 13-step wavespell with the current tone selected', async () => {
    const wrapper = mount(WaveSpellTrack, { props: { wave: mayaDay.waveSpell } })
    const steps = wrapper.findAll('.wavespell-track li')

    expect(steps).toHaveLength(13)
    expect(wrapper.get('[aria-current="step"]').text()).toContain('4')
    expect(wrapper.text()).toContain('藍鷹波符')
    expect(wrapper.text()).toContain('生命波符')
    expect(wrapper.findAll('.wavespell-track__tone')).toHaveLength(13)
    expect(wrapper.findAll('.wavespell-track__seal')).toHaveLength(13)

    await wrapper.findAll('.wavespell-track button')[3]!.trigger('click')
    const selection = wrapper.emitted('select')?.[0]?.[0] as KinDetailSelection
    expect(selection.kin.number).toBe(238)
    expect(selection.context.title).toBe('波符第 4 日')
    expect(selection.context.question).toBe('我應採取什麼形式？')
  })

  it('renders the selected Moon as a 4 by 7 glyph matrix', async () => {
    const wrapper = mount(MoonMatrix, { props: { day: mayaDay } })

    expect(wrapper.findAll('.moon-day')).toHaveLength(28)
    expect(wrapper.findAll('.moon-day__glyphs img')).toHaveLength(56)
    expect(wrapper.findAll('.moon-matrix__weekday img')).toHaveLength(7)
    expect(wrapper.get('.moon-day.is-selected').attributes('aria-current')).toBe('date')

    await wrapper.get('.moon-day.is-selected').trigger('click')
    const selection = wrapper.emitted('select')?.[0]?.[0] as KinDetailSelection
    expect(selection.kin.number).toBe(238)
    expect(selection.context.title).toContain('第 10 日')
  })

  it('renders all 260 Kin as unique interactive matrix cells', async () => {
    const wrapper = mount(KinMatrix)
    const cells = wrapper.findAll('.kin-cell')

    expect(cells).toHaveLength(260)
    expect(new Set(cells.map(cell => cell.text())).size).toBe(260)

    const kin238 = cells.find(cell => cell.attributes('aria-label')?.startsWith('Kin 238，'))
    expect(kin238).toBeTruthy()
    await kin238!.trigger('click')
    const selection = wrapper.emitted('select')?.[0]?.[0] as KinDetailSelection
    expect(selection.kin.number).toBe(238)
    expect(selection.context.title).toBe('260 Kin 總覽')
  })

  it('renders one castle as four complete glyph waves', async () => {
    const wrapper = mount(CastleOverview)

    expect(wrapper.findAll('.castle-tab')).toHaveLength(5)
    expect(wrapper.findAll('.castle-wave')).toHaveLength(4)
    expect(wrapper.findAll('.glyph-kin-button')).toHaveLength(52)

    await wrapper.findAll('.castle-tab')[4]!.trigger('click')
    expect(wrapper.get('#castle-title').text()).toContain('綠色中央施法城堡')
    expect(wrapper.findAll('.glyph-kin-button')[0]!.attributes('aria-label')).toContain('Kin 209')
  })

  it('renders PSI, Goddess Force and life wavespell as compact codes', async () => {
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

    await wrapper.findAll('.synchronic-code')[0]!.trigger('click')
    const selection = wrapper.emitted('select')?.[0]?.[0] as KinDetailSelection
    expect(selection.kin.number).toBe(5)
    expect(selection.context.title).toBe('PSI 心智印記')
  })

  it('opens the shared detail dialog with context-first content', async () => {
    const selection: KinDetailSelection = {
      kin: mayaDay.oracle.guide.kin,
      focus: 'kin',
      context: {
        title: '五方神諭 · 引導',
        description: mayaDay.oracle.guide.details.relationship,
        question: mayaDay.oracle.guide.details.reflection,
      },
    }
    const wrapper = mount(KinDetailDialog, {
      attachTo: document.body,
      props: { selection },
    })

    await nextTick()

    expect(wrapper.get('dialog').attributes()).toHaveProperty('open')
    expect(wrapper.get('.detail-context').text()).toContain('五方神諭 · 引導')
    expect(wrapper.get('.detail-context').text()).toContain(selection.context.question)
    expect(wrapper.get('.detail-section').text()).toContain('白巫師')
    expect(wrapper.findAll('.detail-section')).toHaveLength(2)

    await wrapper.get('.kin-detail-close').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)

    wrapper.unmount()
  })

  it('closes with Escape and restores focus after the parent clears selection', async () => {
    const opener = document.createElement('button')
    document.body.append(opener)
    opener.focus()

    const wrapper = mount(KinDetailDialog, {
      attachTo: document.body,
      props: { selection: null },
    })
    const selection: KinDetailSelection = {
      kin: mayaDay.kin,
      focus: 'tone',
      context: { title: '銀河調性' },
    }

    await wrapper.setProps({ selection })
    await nextTick()
    expect(document.activeElement).toBe(wrapper.get('.kin-detail-close').element)
    expect(wrapper.findAll('.detail-section')).toHaveLength(1)
    expect(wrapper.get('.detail-section').text()).toContain('自我存在')

    await wrapper.get('dialog').trigger('keydown', { key: 'Escape' })
    expect(wrapper.emitted('close')).toHaveLength(1)

    await wrapper.setProps({ selection: null })
    await nextTick()
    expect(document.activeElement).toBe(opener)
    expect(document.body.classList.contains('has-detail-dialog')).toBe(false)

    wrapper.unmount()
    opener.remove()
  })
})
