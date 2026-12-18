import { Switch } from './Field'
import { uid, readAsDataURL, readAsText } from '../styleUtils'
import { useState } from 'react'

export const makeQuestion = (i) => ({
  id: uid(), title: `Question ${i + 1}`, subtitle: 'Choose the answer that fits best.',
  options: [{ id: uid(), text: 'Option 1' }, { id: uid(), text: 'Option 2' }],
  comments: false, submitText: 'Next', logic: [],
})

function Input({ label, value, onChange, multiline, ...rest }) {
  const Tag = multiline ? 'textarea' : 'input'
  return <label className="fld col"><span>{label}</span><Tag value={value} rows={2} onChange={(e) => onChange(e.target.value)} {...rest} /></label>
}

function QuestionEditor({ q, i, questions, update, onFocus }) {
  const setOption = (id, text) => update({ options: q.options.map((o) => (o.id === id ? { ...o, text } : o)) })
  const addOption = () => update({ options: [...q.options, { id: uid(), text: `Option ${q.options.length + 1}` }] })
  const delOption = (id) => update({ options: q.options.filter((o) => o.id !== id), logic: q.logic.filter((r) => r.optionId !== id) })
  const setRule = (id, patch) => update({ logic: q.logic.map((r) => (r.id === id ? { ...r, ...patch } : r)) })
  const addRule = () => update({ logic: [...q.logic, { id: uid(), optionId: q.options[0].id, goTo: 'ty' }] })

  return (
    <details className="card" open={i === 0} onFocus={onFocus} onToggle={(e) => e.target.open && onFocus()}>
      <summary>Question {i + 1}<em>{q.title}</em></summary>
      <Input label="Title" value={q.title} onChange={(v) => update({ title: v })} />
      <Input label="Subtitle" value={q.subtitle} onChange={(v) => update({ subtitle: v })} multiline />

      <div className="sub">Options <small>(minimum 2)</small></div>
      {q.options.map((o) => (
        <div className="optrow" key={o.id}>
          <input value={o.text} aria-label="Option text" onChange={(e) => setOption(o.id, e.target.value)} />
          <button type="button" className="icon" disabled={q.options.length <= 2} title="Delete option" aria-label="Delete option" onClick={() => delOption(o.id)}>×</button>
        </div>
      ))}
      <button type="button" className="ghost" onClick={addOption}>+ Add option</button>

      <Switch label="Additional comments" checked={q.comments} onChange={(v) => update({ comments: v })} />

      <div className="sub">Logic <small>(mock, but works in the preview)</small></div>
      {q.logic.map((r) => (
        <div className="rule" key={r.id}>
          <span>If answer is</span>
          <select value={r.optionId} onChange={(e) => setRule(r.id, { optionId: e.target.value })}>
            {q.options.map((o) => <option key={o.id} value={o.id}>{o.text || 'Untitled'}</option>)}
          </select>
          <span>go to</span>
          <select value={r.goTo} onChange={(e) => setRule(r.id, { goTo: e.target.value })}>
            {questions.map((x, k) => k !== i && <option key={x.id} value={String(k)}>Question {k + 1}</option>)}
            <option value="ty">Thank you page</option>
          </select>
          <button type="button" className="icon" aria-label="Delete condition" onClick={() => update({ logic: q.logic.filter((x) => x.id !== r.id) })}>×</button>
        </div>
      ))}
      <button type="button" className="ghost" onClick={addRule}>+ Add condition</button>

      <Input label="Submit button text" value={q.submitText} onChange={(v) => update({ submitText: v })} />
    </details>
  )
}

function ThankYouEditor({ ty, set }) {
  const [err, setErr] = useState('')
  const onFile = async (e) => {
    const f = e.target.files[0]; if (!f) return
    setErr('')
    const ext = f.name.split('.').pop().toLowerCase()
    try {
      if (['png', 'jpg', 'jpeg', 'gif'].includes(ext)) set({ media: { kind: 'image', src: await readAsDataURL(f), name: f.name } })
      else if (ext === 'json' || ext === 'lottie') {
        const data = JSON.parse(await readAsText(f))
        if (!data.layers) throw new Error()
        set({ media: { kind: 'lottie', data, name: f.name } })
      } else setErr('Use a PNG, JPG, JPEG, GIF or Lottie (.json) file.')
    } catch { setErr('That file is not a valid Lottie animation.') }
    e.target.value = ''
  }
  return (
    <div className="card open">
      <Switch label="Enable thank you page" checked={ty.enabled} onChange={(v) => set({ enabled: v })} />
      {ty.enabled && <>
        <div className="fld col"><span>Media</span>
          <input type="file" accept=".png,.jpg,.jpeg,.gif,.json,.lottie" onChange={onFile} />
          {ty.media && <small>{ty.media.name} · <button type="button" className="link" onClick={() => set({ media: null })}>Remove</button></small>}
          {err && <small className="err">{err}</small>}
        </div>
        <Input label="Title" value={ty.title} onChange={(v) => set({ title: v })} />
        <Input label="Subtitle" value={ty.subtitle} onChange={(v) => set({ subtitle: v })} multiline />
        <Input label="CTA button text" value={ty.ctaText} onChange={(v) => set({ ctaText: v })} />
        <label className="fld col"><span>Redirect</span>
          <select value={ty.redirectType} onChange={(e) => set({ redirectType: e.target.value })}>
            <option value="url">Open a URL</option><option value="close">Close popup</option><option value="restart">Restart survey</option>
          </select>
        </label>
        {ty.redirectType === 'url' && <Input label="URL" value={ty.redirectUrl} onChange={(v) => set({ redirectUrl: v })} placeholder="https://example.com" />}
      </>}
    </div>
  )
}

export default function ContentPanel({ content, setContent, setView }) {
  const { questions, thankYou } = content
  const setCount = (n) => {
    const count = Math.max(1, Math.min(20, n))
    setContent((c) => ({ ...c, questions: Array.from({ length: count }, (_, i) => c.questions[i] || makeQuestion(i)) }))
  }
  const updateQ = (id, patch) => setContent((c) => ({ ...c, questions: c.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)) }))
  return (
    <div className="panel-body">
      <h2>Introduction</h2>
      <div className="card open">
        <label className="fld"><span>Number of survey pages</span>
          <span className="stepper">
            <button type="button" aria-label="Fewer pages" onClick={() => setCount(questions.length - 1)}>−</button>
            <input type="number" min={1} max={20} value={questions.length} onChange={(e) => e.target.value !== '' && setCount(Number(e.target.value))} />
            <button type="button" aria-label="More pages" onClick={() => setCount(questions.length + 1)}>+</button>
          </span>
        </label>
        <small>Each page is one question (1–20).</small>
      </div>
      <h2>Questions</h2>
      {questions.map((q, i) => (
        <QuestionEditor key={q.id} q={q} i={i} questions={questions} update={(p) => updateQ(q.id, p)} onFocus={() => setView(i)} />
      ))}
      <h2>Thank you page</h2>
      <ThankYouEditor ty={thankYou} set={(p) => setContent((c) => ({ ...c, thankYou: { ...c.thankYou, ...p } }))} />
    </div>
  )
}
