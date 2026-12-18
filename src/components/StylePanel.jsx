import { SECTIONS } from '../styleSchema'
import { FieldList } from './Field'

export default function StylePanel({ styles, setStyle, reset }) {
  return (
    <div className="panel-body">
      {SECTIONS.map((s, i) => (
        <details className="card" key={s.id} open={i === 0}>
          <summary>{s.title}</summary>
          <FieldList fields={s.fields} values={styles[s.id]} onChange={(k, v) => setStyle(s.id, k, v)} />
        </details>
      ))}
      <button type="button" className="ghost" onClick={reset}>Reset all styles</button>
    </div>
  )
}
