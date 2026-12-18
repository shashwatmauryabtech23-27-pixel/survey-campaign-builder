import { useEffect, useRef, useState } from 'react'
import lottie from 'lottie-web'
import { fontCss, textCss, marginCss, radiusCss, flexAlign } from '../styleUtils'

function Lottie({ data, style }) {
  const ref = useRef()
  useEffect(() => {
    const a = lottie.loadAnimation({ container: ref.current, renderer: 'svg', loop: true, autoplay: true, animationData: JSON.parse(JSON.stringify(data)) })
    return () => a.destroy()
  }, [data])
  return <div ref={ref} style={style} />
}

function Bullet({ checkbox, on, color }) {
  return (
    <span className="bullet" style={{ borderColor: color, borderRadius: checkbox ? 5 : '50%', background: on && checkbox ? color : 'transparent' }}>
      {on && !checkbox && <i style={{ background: color }} />}
      {on && checkbox && <svg viewBox="0 0 12 12" width="12" height="12"><path d="M2.5 6.5l2.5 2.5 4.5-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </span>
  )
}

function Cross({ s, onClick }) {
  if (!s.enabled) return null
  const box = { width: s.size, height: s.size, borderRadius: s.shape === 'square' ? 6 : s.shape === 'plain' ? 0 : '50%',
    background: s.shape === 'circle' || s.shape === 'square' ? s.fill : 'transparent',
    border: s.shape === 'plain' ? 'none' : `${s.shape === 'outline' ? 2 : 1}px solid ${s.stroke}` }
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', margin: `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px` }}>
      <button type="button" className="cross" aria-label="Close" style={box} onClick={onClick}>
        {s.customIcon ? <img src={s.customIcon} alt="" style={{ width: '70%', height: '70%', objectFit: 'contain' }} />
          : <svg viewBox="0 0 24 24" width={s.size * 0.5} height={s.size * 0.5}><path d="M6 6l12 12M18 6L6 18" stroke={s.crossColor} strokeWidth="2.6" strokeLinecap="round" /></svg>}
      </button>
    </div>
  )
}

function Button({ s, text, onClick }) {
  return (
    <div style={{ display: 'flex', justifyContent: flexAlign[s.align], margin: marginCss(s) }}>
      <button type="button" onClick={onClick} style={{
        ...fontCss(s), width: s.fullWidth ? '100%' : s.width, height: s.height, color: s.color, background: s.bg,
        border: `${s.borderWidth}px solid ${s.borderColor}`, borderRadius: radiusCss(s), cursor: 'pointer',
      }}>{text || 'Button'}</button>
    </div>
  )
}

export default function Preview({ content, styles, view, setView }) {
  const { questions, thankYou: ty } = content
  const [answers, setAnswers] = useState({})
  const [shown, setShown] = useState(false)
  const [replay, setReplay] = useState(0)
  const [toast, setToast] = useState('')
  const delayRef = useRef(0); delayRef.current = styles.appearance.delay

  useEffect(() => {
    setShown(false)
    const t = setTimeout(() => setShown(true), delayRef.current * 1000)
    return () => clearTimeout(t)
  }, [replay])
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2200); return () => clearTimeout(t) } }, [toast])

  const page = view === 'ty' && ty.enabled ? 'ty' : Math.min(typeof view === 'number' ? view : questions.length - 1, questions.length - 1)
  const A = styles.appearance, L = styles.optionList
  const q = page === 'ty' ? null : questions[page]
  const selected = q ? (answers[q.id] || []).filter((id) => q.options.some((o) => o.id === id)) : []

  const choose = (id) => setAnswers((a) => {
    const cur = a[q.id] || []
    const next = L.layout === 'checkbox' ? (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]) : [id]
    return { ...a, [q.id]: next }
  })
  const submit = () => {
    const rule = q.logic.find((r) => selected.includes(r.optionId))
    if (rule && rule.goTo === 'ty' && ty.enabled) return setView('ty')
    if (rule && rule.goTo !== 'ty' && questions[Number(rule.goTo)]) return setView(Number(rule.goTo))
    if (page + 1 < questions.length) return setView(page + 1)
    ty.enabled ? setView('ty') : setShown(false)
  }
  const tyAction = () => {
    if (ty.redirectType === 'close') setShown(false)
    else if (ty.redirectType === 'restart') { setAnswers({}); setView(0) }
    else setToast(`Would open ${ty.redirectUrl || '(no URL set)'}`)
  }

  return (
    <div className="stage">
      <div className="phone">
        <div className="screen">
          <div className="fake-app"><b /><i /><i /><i className="short" /><b className="b2" /><i /><i className="short" /></div>
          <div className="backdrop" style={{ background: A.backdropColor, opacity: shown ? A.backdropOpacity / 100 : 0 }} />
          <div className={'sheet' + (shown ? ' in' : '')} style={{ background: A.bg, borderRadius: radiusCss(A) }}>
            <Cross s={styles.cross} onClick={() => setShown(false)} />
            <div className="sheet-body">
              {q ? <>
                <h3 style={textCss(styles.questionTitle)}>{q.title || 'Untitled question'}</h3>
                {q.subtitle && <p style={textCss(styles.questionSubtitle)}>{q.subtitle}</p>}
                <div className="opts" style={{ gap: L.optionSpacing }} role={L.layout === 'checkbox' ? 'group' : 'radiogroup'}>
                  {q.options.map((o) => {
                    const on = selected.includes(o.id), S = on ? styles.selectedOption : styles.unselectedOption
                    return (
                      <button type="button" key={o.id} onClick={() => choose(o.id)} style={{
                        ...fontCss(S), height: L.height, borderRadius: L.radius, gap: L.bulletSpacing, background: S.bg, color: S.color,
                        border: `${S.borderWidth}px solid ${S.borderColor}`, flexDirection: L.layout === 'alt' ? 'row-reverse' : 'row',
                      }}>
                        {L.layout !== 'filled' && <Bullet checkbox={L.layout === 'checkbox'} on={on} color={S.borderColor} />}
                        <span style={{ flex: 1, textAlign: S.align }}>{o.text || 'Untitled option'}</span>
                      </button>
                    )
                  })}
                </div>
                {q.comments && <textarea className="comment" rows={3} placeholder="Add a comment (optional)" style={{
                  ...fontCss(styles.comment), color: styles.comment.color, background: styles.comment.bg, textAlign: styles.comment.align,
                  border: `${styles.comment.borderWidth}px solid ${styles.comment.borderColor}`,
                }} />}
                <Button s={styles.cta} text={q.submitText} onClick={submit} />
              </> : <div className="ty">
                {ty.media && <div style={{ margin: marginCss(styles.tyImage), display: 'flex', justifyContent: 'center' }}>
                  {ty.media.kind === 'image'
                    ? <img src={ty.media.src} alt="" style={{ width: styles.tyImage.width, height: styles.tyImage.height, objectFit: 'contain', maxWidth: '100%' }} />
                    : <Lottie data={ty.media.data} style={{ width: styles.tyImage.width, height: styles.tyImage.height, maxWidth: '100%' }} />}
                </div>}
                <h3 style={textCss(styles.tyTitle)}>{ty.title}</h3>
                <p style={textCss(styles.tySubtitle)}>{ty.subtitle}</p>
                <Button s={styles.tyButton} text={ty.ctaText} onClick={tyAction} />
              </div>}
            </div>
          </div>
          {toast && <div className="toast">{toast}</div>}
        </div>
      </div>
      <nav className="pager" aria-label="Preview page">
        {questions.map((x, i) => <button type="button" key={x.id} className={page === i ? 'on' : ''} onClick={() => setView(i)}>Q{i + 1}</button>)}
        {ty.enabled && <button type="button" className={page === 'ty' ? 'on' : ''} onClick={() => setView('ty')}>Thanks</button>}
        <button type="button" className="replay" onClick={() => setReplay((r) => r + 1)}>Replay</button>
      </nav>
    </div>
  )
}
