import { MoreHorizontal, Pencil, Plus, Trash2 } from 'lucide-react'
import type { RecordItem, Status } from '../../../types/admin'
import StatusPill from '../StatusPill'
import { ListToolbar, PageHeader } from '../SectionHeader'

type Props = {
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

const categories = ['All categories', 'News & Updates', 'Health Tips']

export default function ArticlesPage({ items, query, setQuery, filter, setFilter, onNew, onEdit, onRemove, onStatus }: Props) {
  return <>
    <PageHeader
      title="Articles"
      description="Write and organize news and health tips for your community."
      action={<button className="cms-btn primary" onClick={onNew}><Plus/> New article</button>}
    />

    <section className="cms-card">
      <ListToolbar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search articles..."
        filter={filter}
        filters={categories}
        onFilterChange={setFilter}
        onReset={() => { setQuery(''); setFilter('All categories') }}
        count={items.length}
        countLabel="articles"
      />

      <div className="cms-table-wrap">
        <table className="cms-table" style={{ minWidth: 820 }}>
          <thead><tr>{['Title', 'Category', 'Small details', 'Date', 'Status', 'Actions'].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
          <tbody>{items.map((item) => <tr key={item.id}>
            <td className="cms-primary">{item.title}</td>
            <td><span className="cms-pill">{item.category}</span></td>
            <td className="cms-secondary">{item.subtitle}</td>
            <td className="cms-secondary">{item.date}</td>
            <td><StatusPill status={item.status}/></td>
            <td><div className="cms-row-actions">
              <button className="cms-small-icon" title="Edit" aria-label={`Edit ${item.title}`} onClick={() => onEdit(item)}><Pencil/></button>
              <button className="cms-small-icon" title={item.status === 'Published' ? 'Unpublish' : 'Publish'} aria-label={`${item.status === 'Published' ? 'Unpublish' : 'Publish'} ${item.title}`} onClick={() => onStatus(item, item.status === 'Published' ? 'Draft' : 'Published')}><MoreHorizontal/></button>
              <button className="cms-small-icon" title="Delete" aria-label={`Delete ${item.title}`} onClick={() => onRemove(item)}><Trash2/></button>
            </div></td>
          </tr>)}</tbody>
        </table>
        {items.length === 0 && <div className="cms-empty">{query || filter !== 'All categories' ? 'No matching articles. Try changing your search or category.' : 'No articles yet. Create your first article to get started.'}</div>}
      </div>
      <div className="cms-pagination"><span>Showing {items.length} {items.length === 1 ? 'article' : 'articles'} · Sample content</span><span>Page 1 of 1</span></div>
    </section>
  </>
}
