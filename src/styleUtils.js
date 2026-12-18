export const radiusCss = (s) => `${s.rtl}px ${s.rtr}px ${s.rbr}px ${s.rbl}px`
export const marginCss = (s) => `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`
export const fontCss = (s) => ({
  fontFamily: `'${s.fontFamily}', system-ui, sans-serif`,
  fontSize: s.fontSize,
  fontWeight: s.bold ? 700 : Number(s.fontWeight ?? 500),
  fontStyle: s.italic ? 'italic' : 'normal',
  textDecoration: s.underline ? 'underline' : 'none',
})
export const textCss = (s) => ({ ...fontCss(s), color: s.color, textAlign: s.align, margin: marginCss(s) })
export const flexAlign = { left: 'flex-start', center: 'center', right: 'flex-end' }
export const uid = () => Math.random().toString(36).slice(2, 9)
export const readAsDataURL = (file) => new Promise((res, rej) => {
  const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file)
})
export const readAsText = (file) => new Promise((res, rej) => {
  const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(file)
})
