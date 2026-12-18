import { readAsDataURL } from '../styleUtils'

function Control({ field, value, onChange }) {
  const { type, label } = field
  if (type === 'color')
    return (
      <label className="fld"><span>{label}</span>
        <span className="colorbox">
          <input type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : '#000000'} onChange={(e) => onChange(e.target.value)} />
          <input type="text" value={value} maxLength={9} onChange={(e) => onChange(e.target.value)} />
        </span>
      </label>
    )
  if (type === 'number')
    return (
      <label className="fld"><span>{label}</span>
        <span className="numbox">
          <input type="range" min={field.min} max={field.max} value={value} onChange={(e) => onChange(Number(e.target.value))} />
          <input type="number" min={field.min} max={field.max} value={value} onChange={(e) => e.target.value !== '' && onChange(Number(e.target.value))} />
        </span>
      </label>
    )
  if (type === 'select')
    return (
      <label className="fld"><span>{label}</span>
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    )
  if (type === 'toggle' && field.group)
    return <button type="button" aria-pressed={!!value} className={'chip' + (value ? ' on' : '')} onClick={() => onChange(!value)}>{label}</button>
  if (type === 'toggle') return <Switch label={label} checked={!!value} onChange={onChange} />
  if (type === 'align')
    return (
      <div className="fld"><span>{label}</span>
        <span className="seg">
          {field.options.map((o) => <button type="button" key={o} className={value === o ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>)}
        </span>
      </div>
    )
  if (type === 'file')
    return (
      <div className="fld"><span>{label}</span>
        <span className="filebox">
          <input type="file" accept="image/png,image/jpeg,image/svg+xml,image/gif" onChange={async (e) => { const f = e.target.files[0]; if (f) onChange(await readAsDataURL(f)) }} />
          {value && <><img src={value} alt="" className="thumb" /><button type="button" className="link" onClick={() => onChange(null)}>Remove</button></>}
        </span>
      </div>
    )
  return null
}

export function Switch({ label, checked, onChange }) {
  return (
    <label className="fld switch"><span>{label}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

export function FieldList({ fields, values, onChange }) {
  const blocks = []
  fields.filter((f) => !f.when || f.when(values)).forEach((f) => {
    const last = blocks[blocks.length - 1]
    if (f.group && last && last.group === f.group) last.items.push(f)
    else blocks.push({ group: f.group, items: [f] })
  })
  const render = (f) => <Control key={f.key} field={f} value={values[f.key]} onChange={(v) => onChange(f.key, v)} />
  return blocks.map((b, i) =>
    b.group ? (
      <fieldset key={i} className="grp"><legend>{b.group}</legend>
        <div className={b.items[0].type === 'toggle' ? 'chips' : 'grid2'}>{b.items.map(render)}</div>
      </fieldset>
    ) : render(b.items[0]),
  )
}
