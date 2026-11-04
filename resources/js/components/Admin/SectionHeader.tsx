import { Filter, Search, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  description: string
  action: ReactNode
  note?: string
}

export function PageHeader({ title, description, action, note = 'Demo content · Edits are not yet connected to the website' }: PageHeaderProps) {
  return <header className="cms-pagehead">
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="cms-demo"><Sparkles/> {note}</div>
    </div>
    {action}
  </header>
}

type ListToolbarProps = {
  query: string
  onQueryChange: (value: string) => void
  placeholder: string
  filter: string
  filters: string[]
  onFilterChange: (value: string) => void
  onReset: () => void
  count: number
  countLabel: string
}

export function ListToolbar({ query, onQueryChange, placeholder, filter, filters, onFilterChange, onReset, count, countLabel }: ListToolbarProps) {
  return <div className="cms-toolbar">
    <label className="cms-filter-search">
      <Search/>
      <input placeholder={placeholder} value={query} onChange={(event) => onQueryChange(event.target.value)}/>
    </label>
    <select className="cms-select" value={filter} onChange={(event) => onFilterChange(event.target.value)}>
      {filters.map((option) => <option key={option}>{option}</option>)}
    </select>
    <button className="cms-btn" onClick={onReset}><Filter/> Reset</button>
    <span className="cms-toolbar-spacer"/>
    <span className="cms-secondary">{count} {countLabel}</span>
  </div>
}
