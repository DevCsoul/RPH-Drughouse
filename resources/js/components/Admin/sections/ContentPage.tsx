import { MoreHorizontal, Pencil, Plus, Trash2 } from 'lucide-react'
import type { RecordItem, Section, Status } from '../../../types/admin'
import { sectionTitle } from '../../../types/admin'
import { ListToolbar, PageHeader } from '../SectionHeader'
import StatusPill from '../StatusPill'

export type ContentPageProps = {
  section: Exclude<Section, 'overview' | 'articles' | 'users'>
  items: RecordItem[]
  query: string
  setQuery: (value: string) => void
  filter: string
  setFilter: (value: string) => void
  onNew: () => void
  onEdit: (item: RecordItem) => void
  onRemove: (item: RecordItem) => void
  onStatus: (item: RecordItem, status: Status) => void
}

type ContentSection = ContentPageProps['section']

const description: Record<ContentSection, string> = {
  branches: 'Keep branch locations, contact details, and hours up to date.',
  services: 'Manage the services visitors can find on your website.',
  faqs: 'Help visitors find clear answers to common questions.',
  testimonials: 'Review and publish feedback shared by your customers.',
  inbox: 'Review contact messages and franchise inquiries in one place.',
}

const headings: Record<ContentSection, string[]> = {
  branches: ['Branch', 'Area and contact', 'Operating hours', 'Visibility'],
  services: ['Service', 'Description', 'Order', 'Status'],
  faqs: ['Question', 'Answer', 'Category', 'Status'],
  testimonials: ['Customer', 'Testimonial', 'Rating', 'Status'],
  inbox: ['Sender', 'Message and type', 'Received', 'Status'],
}

const statusOptions: Record<ContentSection, string[]> = {
  branches: ['All status', 'Published', 'Draft'],
  services: ['All status', 'Published', 'Draft'],
  faqs: ['All status', 'Published', 'Draft'],
  testimonials: ['All status', 'Published', 'Pending', 'Hidden'],
  inbox: ['All status', 'Unread', 'Pending', 'In Progress', 'Resolved'],
}

function nextStatus(section: ContentSection, status: Status): Status {
  if (section === 'inbox') return status === 'Resolved' ? 'Pending' : status === 'Unread' ? 'In Progress' : 'Resolved'
  return status === 'Published' ? 'Draft' : 'Published'
}

export default function ContentPage({ section, items, query, setQuery, filter, setFilter, onNew, onEdit, onRemove, onStatus }: ContentPageProps) {
  const createLabel = section === 'faqs' ? 'FAQ' : section === 'inbox' ? 'inquiry' : section.slice(0, -1)

  return <>
    <PageHeader title={sectionTitle[section]} description={description[section]} action={<button className="cms-btn primary" onClick={onNew}><Plus/> New {createLabel}</button>}/>

    <section className="cms-card">
      <ListToolbar query={query} onQueryChange={setQuery} placeholder={`Search ${section}...`} filter={filter} filters={statusOptions[section]} onFilterChange={setFilter} onReset={() => { setQuery(''); setFilter('All status') }} count={items.length} countLabel="records"/>

      <div className="cms-table-wrap"><table className="cms-table">
        <thead><tr>{headings[section].map((heading) => <th key={heading}>{heading}</th>)}<th>Actions</th></tr></thead>
        <tbody>{items.map((item) => <tr key={item.id}>
          <td className="cms-primary">{item.title}</td>
          <td>{item.subtitle}{section === 'branches' && item.mapUrl && <div><a href={item.mapUrl.startsWith('http') ? item.mapUrl : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapUrl)}`} target="_blank" rel="noreferrer" style={{ color: '#187550', fontSize: 11 }}>Open map ↗</a></div>}</td>
          <td className="cms-secondary">{section === 'faqs' || section === 'testimonials' ? item.category : item.date}</td>
          <td><StatusPill status={item.status}/></td>
          <td><div className="cms-row-actions">
            <button className="cms-small-icon" title="Edit" aria-label={`Edit ${item.title}`} onClick={() => onEdit(item)}><Pencil/></button>
            <button className="cms-small-icon" title={section === 'inbox' ? 'Update inquiry status' : 'Change visibility'} aria-label={`Change status for ${item.title}`} onClick={() => onStatus(item, nextStatus(section, item.status))}><MoreHorizontal/></button>
            <button className="cms-small-icon" title="Delete" aria-label={`Delete ${item.title}`} onClick={() => onRemove(item)}><Trash2/></button>
          </div></td>
        </tr>)}</tbody>
      </table>{items.length === 0 && <div className="cms-empty">{query || filter !== 'All status' ? 'No matching records. Try changing your search or filters.' : `No ${section} yet. Create your first item to get started.`}</div>}</div>
      <div className="cms-pagination"><span>Showing {items.length} {items.length === 1 ? 'record' : 'records'} · Sample content</span><span>Page 1 of 1</span></div>
    </section>
  </>
}

export function createContentPage(section: ContentSection) {
  return function ContentSectionPage(props: Omit<ContentPageProps, 'section'>) {
    return <ContentPage section={section} {...props}/>
  }
}
