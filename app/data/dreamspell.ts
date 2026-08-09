import type {
  GalacticTone,
  RadialPlasma,
  SealColor,
  SolarSeal,
} from '~/types/dreamspell'
import { getSealDetails, getToneDetails } from '~/data/interpretations'

const assetPath = (path: string): string => `./${path.replace(/^\/+/, '')}`

const SEAL_GLYPH_FILES = [
  'seal-01.svg',
  'seal-02.svg',
  'seal-03.svg',
  'seal-04.svg',
  'seal-05.svg',
  'seal-06.svg',
  'seal-07.svg',
  'seal-08.svg',
  'seal-09.svg',
  'seal-10.svg',
  'seal-11.svg',
  'seal-12.svg',
  'seal-13.svg',
  'seal-14.svg',
  'seal-15.svg',
  'seal-16.svg',
  'seal-17.svg',
  // The upstream normal set has the White Mirror and Blue Storm filenames reversed.
  'seal-19.svg',
  'seal-18.svg',
  'seal-20.svg',
] as const

const seal = (
  number: number,
  name: string,
  shortName: string,
  color: SealColor,
  colorName: string,
  keywords: readonly [string, string, string],
): SolarSeal => {
  const [power, action, essence] = keywords

  return {
    number,
    name,
    shortName,
    color,
    colorName,
    power,
    action,
    essence,
    keywords,
    glyphPath: assetPath(`glyphs/${SEAL_GLYPH_FILES[number - 1]}`),
    details: getSealDetails(number),
  }
}

export const SOLAR_SEALS: readonly SolarSeal[] = [
  seal(1, '紅龍', '龍', 'red', '紅色', ['誕生', '滋養', '存在']),
  seal(2, '白風', '風', 'white', '白色', ['靈性', '溝通', '呼吸']),
  seal(3, '藍夜', '夜', 'blue', '藍色', ['豐盛', '直覺', '夢想']),
  seal(4, '黃種子', '種子', 'yellow', '黃色', ['目標', '覺知', '開花']),
  seal(5, '紅蛇', '蛇', 'red', '紅色', ['生命力', '本能', '生存']),
  seal(6, '白世界橋', '世界橋', 'white', '白色', ['平等', '死亡', '機會']),
  seal(7, '藍手', '手', 'blue', '藍色', ['知曉', '療癒', '完成']),
  seal(8, '黃星星', '星星', 'yellow', '黃色', ['優雅', '藝術', '美麗']),
  seal(9, '紅月', '月', 'red', '紅色', ['淨化', '流動', '宇宙之水']),
  seal(10, '白狗', '狗', 'white', '白色', ['愛', '忠誠', '心']),
  seal(11, '藍猴', '猴', 'blue', '藍色', ['魔法', '遊戲', '幻象']),
  seal(12, '黃人', '人', 'yellow', '黃色', ['自由意志', '影響', '智慧']),
  seal(13, '紅天行者', '天行者', 'red', '紅色', ['空間', '探索', '覺醒']),
  seal(14, '白巫師', '巫師', 'white', '白色', ['永恆', '接納', '魅力']),
  seal(15, '藍鷹', '鷹', 'blue', '藍色', ['視野', '創造', '心智']),
  seal(16, '黃戰士', '戰士', 'yellow', '黃色', ['智慧', '提問', '勇敢']),
  seal(17, '紅地球', '地球', 'red', '紅色', ['演化', '同步', '導航']),
  seal(18, '白鏡', '鏡', 'white', '白色', ['無盡', '秩序', '反映']),
  seal(19, '藍風暴', '風暴', 'blue', '藍色', ['自我生成', '催化', '能量']),
  seal(20, '黃太陽', '太陽', 'yellow', '黃色', ['普世之火', '啟蒙', '生命']),
] as const

const tone = (
  number: number,
  name: string,
  action: string,
  power: string,
  essence: string,
): GalacticTone => ({
  number,
  name,
  action,
  power,
  essence,
  glyphPath: assetPath(`tones/tone-${String(number).padStart(2, '0')}.svg`),
  details: getToneDetails(number),
})

export const GALACTIC_TONES: readonly GalacticTone[] = [
  tone(1, '磁性', '吸引', '統一', '目的'),
  tone(2, '月亮', '穩定', '極性', '挑戰'),
  tone(3, '電力', '連結', '活化', '服務'),
  tone(4, '自我存在', '衡量', '定義', '形式'),
  tone(5, '超頻', '主導', '授權', '光輝'),
  tone(6, '韻律', '平衡', '組織', '平等'),
  tone(7, '共振', '啟發', '調頻', '引導'),
  tone(8, '銀河', '模範', '協調', '完整'),
  tone(9, '太陽', '實現', '脈動', '意圖'),
  tone(10, '行星', '產生', '完善', '顯化'),
  tone(11, '光譜', '解放', '溶解', '釋放'),
  tone(12, '水晶', '普及', '奉獻', '合作'),
  tone(13, '宇宙', '超越', '持續', '臨在'),
] as const

export const ORACLE_LABELS = {
  guide: '引導',
  support: '支持',
  destiny: '主印記',
  challenge: '挑戰',
  hidden: '隱藏推動',
} as const

export const RADIAL_PLASMAS: readonly RadialPlasma[] = [
  { number: 1, name: 'Dali', color: 'yellow', glyphPath: assetPath('plasmas/dali.svg') },
  { number: 2, name: 'Seli', color: 'red', glyphPath: assetPath('plasmas/seli.svg') },
  { number: 3, name: 'Gamma', color: 'white', glyphPath: assetPath('plasmas/gamma.svg') },
  { number: 4, name: 'Kali', color: 'blue', glyphPath: assetPath('plasmas/kali.svg') },
  { number: 5, name: 'Alpha', color: 'yellow', glyphPath: assetPath('plasmas/alpha.svg') },
  { number: 6, name: 'Limi', color: 'red', glyphPath: assetPath('plasmas/limi.svg') },
  { number: 7, name: 'Silio', color: 'white', glyphPath: assetPath('plasmas/silio.svg') },
] as const

export const PLASMA_NAMES = RADIAL_PLASMAS.map(plasma => plasma.name)

export const WEEK_NAMES = ['紅週', '白週', '藍週', '黃週'] as const

export const getSeal = (number: number): SolarSeal => {
  const normalized = ((number - 1) % 20 + 20) % 20
  return SOLAR_SEALS[normalized]!
}

export const getTone = (number: number): GalacticTone => {
  const normalized = ((number - 1) % 13 + 13) % 13
  return GALACTIC_TONES[normalized]!
}
