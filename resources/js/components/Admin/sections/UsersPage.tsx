import { Ban, KeyRound, Pencil, Plus, Trash2 } from 'lucide-react'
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
  onReset: (item: RecordItem) => void
}

const statuses = ['All status', 'Active', 'Inactive']

export default function UsersPage({ items, query, setQuery, filter, setFilter, onNew, onEdit, onRemove, onStatus, onReset }: Props) {
  return <>
    <PageHeader
      title="Users"
      description="Manage staff and administrator access to the CMS."
      note="Demo accounts · User changes are not yet connected to authentication"
      action={<button className="cms-btn primary" onClick={onNew}><Plus/> Add user</button>}
    />

    <section className="cms-card">
      <ListToolbar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search users..."
        filter={filter}
        filters={statuses}
        onFilterChange={setFilter}
        onReset={() => { setQuery(''); setFilter('All status') }}
        count={items.length}
        countLabel="users"
      />

      <div className="cms-table-wrap">
        <table className="cms-table" style={{ minWidth: 780 }}>
          <thead><tr>{['Name', 'Email', 'Role', 'Created', 'Status', 'Actions'].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
          <tbody>{items.map((item) => <tr key={item.id}>
            <td className="cms-primary">{item.title}</td>
            <td>{item.subtitle}</td>
            <td><span className="cms-pill">{item.category}</span></td>
            <td className="cms-secondary">{item.date}</td>
            <td><StatusPill status={item.status}/></td>
            <td><div className="cms-row-actions">
              <button className="cms-small-icon" title="Reset password" aria-label={`Reset password for ${item.title}`} onClick={() => onReset(item)}><KeyRound/></button>
              <button className="cms-small-icon" title={item.status === 'Active' ? 'Block user' : 'Unblock user'} aria-label={`${item.status === 'Active' ? 'Block' : 'Unblock'} ${item.title}`} onClick={() => onStatus(item, item.status === 'Active' ? 'Inactive' : 'Active')}><Ban/></button>
              <button className="cms-small-icon" title="Edit user" aria-label={`Edit ${item.title}`} onClick={() => onEdit(item)}><Pencil/></button>
              <button className="cms-small-icon" title="Remove user" aria-label={`Remove ${item.title}`} onClick={() => onRemove(item)}><Trash2/></button>
            </div></td>
          </tr>)}</tbody>
        </table>
        {items.length === 0 && <div className="cms-empty">No users found.</div>}
      </div>
      <div className="cms-pagination"><span>Showing {items.length} {items.length === 1 ? 'user' : 'users'}</span><span>Preview accounts</span></div>
    </section>
  </>
}
