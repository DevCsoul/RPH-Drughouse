import { useRef, useState } from 'react'
import { Bold, Check, FileImage, Italic, List, ListOrdered, X } from 'lucide-react'
import type { FormEvent, KeyboardEvent, ReactNode } from 'react'
import type { RecordItem, Status } from '../../../types/admin'

type ArticleForm = {
  title: string
  subtitle: string
  category: string
  status: Status
  date: string
}

type Props = {
  item: RecordItem | null
  onClose: () => void
  onSave: (data: Omit<RecordItem, 'id'>, id?: number) => void
}

export default function ArticleEditor({ item, onClose, onSave }: Props) {
  const editor = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState<ArticleForm>(() => ({
    title: item?.title ?? '',
    subtitle: item?.subtitle ?? '',
    category: item?.category === 'Health Tips' ? 'Health Tips' : 'News & Updates',
    status: item?.status ?? 'Draft',
    date: item?.date ?? new Date().toISOString().slice(0, 10),
  }))

  function format(command: string, value?: string) {
    editor.current?.focus()
    document.execCommand(command, false, value)
  }

  function handleEditorKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab') return

    event.preventDefault()
    const node = window.getSelection()?.anchorNode
    if (node?.parentElement?.closest('li')) {
      document.execCommand(event.shiftKey ? 'outdent' : 'indent', false)
      return
    }

    document.execCommand('insertHTML', false, event.shiftKey ? '' : '&nbsp;&nbsp;&nbsp;&nbsp;')
  }

  function addImage(file?: File) {
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      editor.current?.focus()
      const alt = file.name.replace(/[&<>"']/g, '')
      document.execCommand('insertHTML', false, `<p><img src="${reader.result}" alt="${alt}" /></p><p><br></p>`)
    }
    reader.readAsDataURL(file)
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave({ ...form, detail: editor.current?.innerHTML ?? item?.detail ?? '' }, item?.id)
  }

  return <div className="cms-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <form className="cms-modal" style={{ width: 'min(1000px, 100%)' }} onSubmit={save}>
      <header className="cms-modalhead">
        <div>
          <h2>{item ? 'Edit article' : 'Write an article'}</h2>
          <span style={{ fontSize: 11, color: '#87938d' }}>Your changes are kept in this browser preview.</span>
        </div>
        <button type="button" className="cms-small-icon" onClick={onClose} aria-label="Close"><X/></button>
      </header>

      <div className="cms-modalbody" style={{ gap: 14 }}>
        <div className="cms-article-head">
          <Field label="Article title">
            <input required autoFocus placeholder="Give your article a clear title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })}/>
          </Field>
          <Field label="Category">
            <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
              <option>News &amp; Updates</option>
              <option>Health Tips</option>
            </select>
          </Field>
        </div>

        <Field label={<>Small details <span className="cms-label-hint">· short summary shown in article list</span></>}>
          <input required maxLength={180} placeholder="A brief introduction to your article" value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })}/>
        </Field>

        <Field label="Article content">
          <div className="cms-editor">
            <div className="cms-editor-toolbar" aria-label="Article formatting toolbar">
              <ToolButton label="Bold" onClick={() => format('bold')}><Bold/></ToolButton>
              <ToolButton label="Italic" onClick={() => format('italic')}><Italic/></ToolButton>
              <span className="cms-editor-divider"/>
              <select aria-label="Text size" defaultValue="3" onChange={(event) => format('fontSize', event.target.value)}>
                <option value="2">Smaller</option><option value="3">Normal</option><option value="4">Larger</option><option value="5">Largest</option>
              </select>
              <span className="cms-editor-divider"/>
              <select aria-label="Paragraph style" defaultValue="P" onChange={(event) => format('formatBlock', event.target.value)}>
                <option value="P">Paragraph</option><option value="H1">Heading</option><option value="H2">Subheading</option><option value="H3">Section heading</option><option value="BLOCKQUOTE">Quote</option>
              </select>
              <span className="cms-editor-divider"/>
              <ToolButton label="Bulleted list" onClick={() => format('insertUnorderedList')}><List/></ToolButton>
              <ToolButton label="Numbered list" onClick={() => format('insertOrderedList')}><ListOrdered/></ToolButton>
              <span className="cms-editor-divider"/>
              <label className="cms-btn cms-editor-image-button"><FileImage/> Add image
                <input type="file" accept="image/*" hidden onChange={(event) => { addImage(event.target.files?.[0]); event.currentTarget.value = '' }}/>
              </label>
            </div>

            <div
              ref={editor}
              className="cms-editor-area"
              contentEditable
              suppressContentEditableWarning
              role="textbox"
              aria-label="Article body"
              aria-multiline="true"
              data-placeholder="Start writing your article here. Use the toolbar to format text, add headings, lists, and images."
              onKeyDown={handleEditorKeyDown}
              dangerouslySetInnerHTML={{ __html: item?.detail ?? '' }}
            />
            <div className="cms-editor-foot"><span>Rich text editor · Select text to format it</span></div>
          </div>
        </Field>

        <div className="cms-editor-meta">
          <Field label="Status">
            <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as Status })}>
              <option>Draft</option><option>Published</option><option>Archived</option>
            </select>
          </Field>
          <Field label="Publication date">
            <input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })}/>
          </Field>
        </div>
      </div>

      <footer className="cms-modalfoot">
        <button type="button" className="cms-btn" onClick={onClose}>Cancel</button>
        <button type="submit" className="cms-btn primary"><Check/> Save article</button>
      </footer>
    </form>
  </div>
}

function Field({ label, children }: { label: ReactNode; children: ReactNode }) {
  return <div className="cms-field"><label>{label}</label>{children}</div>
}

function ToolButton({ label, children, onClick }: { label: string; children: ReactNode; onClick: () => void }) {
  return <button type="button" title={label} aria-label={label} onMouseDown={(event) => event.preventDefault()} onClick={onClick}>{children}</button>
}
