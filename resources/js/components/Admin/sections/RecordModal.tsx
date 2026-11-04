import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import type { RecordItem, Section, Status } from '../../../types/admin'

type FormValues = {
  title: string
  subtitle: string
  category: string
  status: Status
  date: string
  mapUrl: string
}

type Props = {
  section: Section
  item: RecordItem | null
  onClose: () => void
  onSave: (data: Omit<RecordItem, 'id'>, id?: number) => void
}

const categoryOptions: Record<Section, string[]> = {
  overview: [],
  articles: ['News & Updates', 'Health Tips'],
  branches: ['General', 'Branches', 'Services', 'Franchise'],
  services: ['General', 'Branches', 'Services', 'Franchise'],
  faqs: ['General', 'Branches', 'Services', 'Franchise'],
  testimonials: ['General', 'Branches', 'Services', 'Franchise'],
  inbox: ['Contact', 'Franchise'],
  users: ['Admin', 'Staff'],
}

function statusOptions(section: Section): Status[] {
  if (section === 'inbox') return ['Unread', 'Pending', 'In Progress', 'Resolved']
  if (section === 'users') return ['Active', 'Inactive']
  return ['Draft', 'Published', 'Archived']
}

function recordName(section: Section) {
  const names: Partial<Record<Section, string>> = {
    articles: 'article', branches: 'branch', services: 'service', faqs: 'FAQ',
    testimonials: 'testimonial', inbox: 'inquiry', users: 'user',
  }
  return names[section] ?? 'record'
}

export default function RecordModal({ section, item, onClose, onSave }: Props) {
  const [form, setForm] = useState<FormValues>(() => ({
    title: item?.title ?? '',
    subtitle: item?.subtitle ?? '',
    category: item?.category ?? (section === 'users' ? 'Staff' : section === 'articles' ? 'News & Updates' : ''),
    status: item?.status ?? (section === 'users' ? 'Active' : 'Draft'),
    date: item?.date ?? new Date().toISOString().slice(0, 10),
    mapUrl: item?.mapUrl ?? '',
  }))

  const name = recordName(section)

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave(form, item?.id)
  }

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  return <div className="cms-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <form className="cms-modal" onSubmit={save}>
      <header className="cms-modalhead">
        <h2>{item ? `Edit ${name}` : `Create ${name}`}</h2>
        <button type="button" className="cms-small-icon" onClick={onClose} aria-label="Close"><X/></button>
      </header>

      <div className="cms-modalbody">
        <Field label={section === 'users' ? 'Name' : section === 'inbox' ? 'Sender name' : section === 'testimonials' ? 'Customer name' : section === 'faqs' ? 'Question' : 'Title'}>
          <input required autoFocus value={form.title} onChange={(event) => update('title', event.target.value)}/>
        </Field>

        <Field label={section === 'users' ? 'Email address' : section === 'inbox' ? 'Subject' : section === 'testimonials' ? 'Testimonial' : section === 'faqs' ? 'Answer' : section === 'branches' ? 'Address and contact details' : 'Description'}>
          <textarea required value={form.subtitle} onChange={(event) => update('subtitle', event.target.value)}/>
        </Field>

        {section === 'branches' && <Field label="Google Maps link or location">
          <input placeholder="Paste a Google Maps link or enter a place name" value={form.mapUrl} onChange={(event) => update('mapUrl', event.target.value)}/>
          <small className="cms-field-hint">Add a Maps URL or location visitors can use to find this branch.</small>
        </Field>}

        <div className="cms-editor-meta">
          <Field label={section === 'users' ? 'Role' : 'Category'}>
            <select value={form.category} onChange={(event) => update('category', event.target.value)}>
              {categoryOptions[section].map((option) => <option key={option}>{option}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select value={form.status} onChange={(event) => update('status', event.target.value as Status)}>
              {statusOptions(section).map((status) => <option key={status}>{status}</option>)}
            </select>
          </Field>
        </div>

        <p className="cms-notice">This preview stores changes only in the current browser session.</p>
      </div>

      <footer className="cms-modalfoot">
        <button type="button" className="cms-btn" onClick={onClose}>Cancel</button>
        <button type="submit" className="cms-btn primary"><Check/> {item ? 'Save changes' : `Create ${name}`}</button>
      </footer>
    </form>
  </div>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="cms-field"><label>{label}</label>{children}</div>
}
