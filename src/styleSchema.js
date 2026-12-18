// Schema-driven styling: each section lists its fields + defaults.
// The Styling tab and the default state are both generated from this file,
// so adding a new control = adding one line here.
export const FONTS = ['Figtree', 'Inter', 'Poppins', 'Playfair Display', 'Lora', 'Roboto Mono', 'Georgia', 'Arial']
const W = ['300', '400', '500', '600', '700', '800']

const color = (key, label, def, group) => ({ key, label, def, group, type: 'color' })
const num = (key, label, def, min, max, group, when) => ({ key, label, def, min, max, group, when, type: 'number' })
const sel = (key, label, def, options, group) => ({ key, label, def, options, group, type: 'select' })
const tog = (key, label, def, group) => ({ key, label, def, group, type: 'toggle' })
const align = (def = 'left') => ({ key: 'align', label: 'Alignment', def, options: ['left', 'center', 'right'], type: 'align' })

const font = (size, weight, family = 'Figtree') => [
  sel('fontFamily', 'Font', family, FONTS),
  num('fontSize', 'Size', size, 8, 56),
  sel('fontWeight', 'Weight', weight, W),
]
const fontStyle = () => ['bold', 'italic', 'underline'].map((k) => tog(k, k[0].toUpperCase() + k.slice(1), false, 'Font style'))
const margins = (t, r, b, l) => [num('mt', 'Top', t, 0, 80, 'Margin'), num('mb', 'Bottom', b, 0, 80, 'Margin'), num('ml', 'Left', l, 0, 80, 'Margin'), num('mr', 'Right', r, 0, 80, 'Margin')]
const radius = (tl, tr, bl, br, max = 60) => [['tl', 'Top left', tl], ['tr', 'Top right', tr], ['bl', 'Bottom left', bl], ['br', 'Bottom right', br]].map(([k, l, v]) => num('r' + k, l, v, 0, max, 'Corner radius'))

const textFields = (col, size, weight, a, m) => [color('color', 'Color', col), ...font(size, weight), ...fontStyle(), align(a), ...margins(...m)]
const boxFields = (b, t, bg, bw, weight) => [
  color('borderColor', 'Border', b, 'Colors'), color('color', 'Text', t, 'Colors'), color('bg', 'Background', bg, 'Colors'),
  num('borderWidth', 'Border width', bw, 0, 8), ...font(15, weight), ...fontStyle(), align('left'),
]
const buttonFields = (bg, fg) => [
  tog('fullWidth', 'Occupy full width', true),
  color('borderColor', 'Border', bg, 'Colors'), color('color', 'Text', fg, 'Colors'), color('bg', 'Background', bg, 'Colors'),
  sel('fontFamily', 'Font', 'Figtree', FONTS), num('fontSize', 'Size', 16, 8, 40),
  tog('bold', 'Bold', true, 'Font style'), tog('italic', 'Italic', false, 'Font style'),
  num('height', 'Height', 48, 28, 80), num('width', 'Width', 200, 80, 320, undefined, (v) => !v.fullWidth),
  num('borderWidth', 'Border width', 0, 0, 6), ...radius(12, 12, 12, 12), align('center'), ...margins(16, 0, 0, 0),
]

export const SECTIONS = [
  { id: 'appearance', title: 'Appearance', fields: [
    color('bg', 'Background color', '#ffffff', 'Colors'), ...radius(24, 24, 0, 0),
    num('delay', 'Delay (seconds)', 0, 0, 10, 'Display'),
    color('backdropColor', 'Backdrop color', '#0f172a', 'Backdrop'), num('backdropOpacity', 'Backdrop opacity (%)', 55, 0, 100, 'Backdrop'),
  ] },
  { id: 'questionTitle', title: 'Question title', fields: textFields('#111827', 22, '700', 'left', [8, 0, 6, 0]) },
  { id: 'questionSubtitle', title: 'Question subtitle', fields: textFields('#5b6475', 15, '400', 'left', [0, 0, 16, 0]) },
  { id: 'optionList', title: 'Option list', fields: [
    sel('layout', 'Layout', 'radio', ['radio', 'checkbox', 'filled', 'alt']),
    num('height', 'Option height', 48, 32, 96, 'Dimensions'),
    num('bulletSpacing', 'Bullet spacing', 12, 0, 32, 'Spacing'), num('optionSpacing', 'Option spacing', 10, 0, 40, 'Spacing'),
    num('radius', 'Corner radius (all)', 12, 0, 40),
  ] },
  { id: 'selectedOption', title: 'Selected option', fields: boxFields('#3b4cca', '#1b2459', '#eef0ff', 2, '600') },
  { id: 'unselectedOption', title: 'Unselected option', fields: boxFields('#d5d9e2', '#1f2937', '#ffffff', 1, '500') },
  { id: 'comment', title: 'Additional comment', fields: boxFields('#d5d9e2', '#1f2937', '#f8f9fb', 1, '400') },
  { id: 'cta', title: 'CTA button', fields: buttonFields('#1b1f2a', '#ffffff') },
  { id: 'cross', title: 'Cross button', fields: [
    tog('enabled', 'Show cross button', true),
    sel('shape', 'Style', 'circle', ['plain', 'circle', 'square', 'outline']),
    { key: 'customIcon', label: 'Custom icon', def: null, type: 'file' },
    color('crossColor', 'Cross', '#ffffff', 'Colors'), color('fill', 'Fill', '#1b1f2a', 'Colors'), color('stroke', 'Stroke', '#1b1f2a', 'Colors'),
    num('size', 'Size', 28, 16, 56), ...margins(12, 12, 0, 0),
  ] },
  { id: 'tyTitle', title: 'Thank you title', fields: textFields('#111827', 24, '700', 'center', [8, 0, 6, 0]) },
  { id: 'tySubtitle', title: 'Thank you subtitle', fields: textFields('#5b6475', 15, '400', 'center', [0, 0, 16, 0]) },
  { id: 'tyImage', title: 'Thank you image', fields: [num('width', 'Width', 160, 40, 320), num('height', 'Height', 160, 40, 320), ...margins(8, 0, 8, 0)] },
  { id: 'tyButton', title: 'Thank you button', fields: buttonFields('#3b4cca', '#ffffff') },
]

export const DEFAULT_STYLES = Object.fromEntries(
  SECTIONS.map((s) => [s.id, Object.fromEntries(s.fields.map((f) => [f.key, f.def]))]),
)
