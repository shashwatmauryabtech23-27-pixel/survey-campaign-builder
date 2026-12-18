import { useState } from 'react'
import ContentPanel, { makeQuestion } from './components/ContentPanel'
import StylePanel from './components/StylePanel'
import Preview from './components/Preview'
import { DEFAULT_STYLES } from './styleSchema'

const initialContent = () => ({
  questions: [makeQuestion(0)],
  thankYou: { enabled: true, media: null, title: 'Thank you!', subtitle: 'Your feedback helps us improve.', ctaText: 'Done', redirectType: 'close', redirectUrl: '' },
})

export default function App() {
  const [tab, setTab] = useState('content')
  const [content, setContent] = useState(initialContent)
  const [styles, setStyles] = useState(DEFAULT_STYLES)
  const [view, setView] = useState(0)
  const setStyle = (sec, key, val) => setStyles((s) => ({ ...s, [sec]: { ...s[sec], [key]: val } }))

  return (
    <div className="app">
      <section className="editor" aria-label="Editor">
        <header>
          <h1>Survey campaign builder</h1>
          <div className="tabs" role="tablist">
            {['content', 'styling'].map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'content' ? 'Content' : 'Styling'}</button>
            ))}
          </div>
        </header>
        <div className="scroll">
          {tab === 'content'
            ? <ContentPanel content={content} setContent={setContent} setView={setView} />
            : <StylePanel styles={styles} setStyle={setStyle} reset={() => setStyles(DEFAULT_STYLES)} />}
        </div>
      </section>
      <section className="preview" aria-label="Live preview">
        <Preview content={content} styles={styles} view={view} setView={setView} />
      </section>
    </div>
  )
}
