import { router } from '@inertiajs/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Bell, ChevronDown, ChevronRight, LogOut, Menu, Search } from 'lucide-react'
import '../../../css/admin.css'
import { nav, seed } from '../../data/admin'
import type { RecordItem, Section, Status } from '../../types/admin'
import { sectionTitle } from '../../types/admin'
import OverviewPage from '../../components/Admin/sections/OverviewPage'
import ArticlesPage from '../../components/Admin/sections/ArticlesPage'
import UsersPage from '../../components/Admin/sections/UsersPage'
import BranchesPage from '../../components/Admin/sections/BranchesPage'
import ServicesPage from '../../components/Admin/sections/ServicesPage'
import FaqsPage from '../../components/Admin/sections/FaqsPage'
import TestimonialsPage from '../../components/Admin/sections/TestimonialsPage'
import InboxPage from '../../components/Admin/sections/InboxPage'
import ArticleEditor from '../../components/Admin/sections/ArticleEditor'
import RecordModal from '../../components/Admin/sections/RecordModal'

export default function Dashboard() {
  const [section, setSection] = useState<Section>('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [signOutOpen, setSignOutOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [records, setRecords] = useState(seed)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All status')
  const [modal, setModal] = useState<RecordItem | 'new' | null>(null)
  const [toast, setToast] = useState('')
  const profileRef = useRef<HTMLDivElement>(null)

  const items = section === 'overview' ? [] : records[section]
  const filtered = useMemo(() => items.filter((item) =>
    `${item.title} ${item.subtitle} ${item.category}`.toLowerCase().includes(query.toLowerCase()) &&
    (filter === 'All status' || filter === 'All categories' || (section === 'articles' ? item.category === filter : item.status === filter)),
  ), [items, query, filter, section])
  const searchResults = useMemo(() => Object.entries(records)
    .flatMap(([key, rows]) => rows.map((item) => ({ ...item, section: key as Section })))
    .filter((item) => `${item.title} ${item.subtitle} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()))
    .slice(0, 8), [records, query])

  useEffect(() => {
    if (!profileOpen) return

    function closeOnOutsideClick(event: PointerEvent) {
      if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [profileOpen])

  function notify(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }

  function saveRecord(data: Omit<RecordItem, 'id'>, id?: number) {
    if (section === 'overview') return
    setRecords((current) => ({
      ...current,
      [section]: id
        ? current[section].map((item) => item.id === id ? { ...item, ...data } : item)
        : [{ ...data, id: Date.now() }, ...current[section]],
    }))
    setModal(null)
    notify('Changes updated in this preview session')
  }

  function updateStatus(item: RecordItem, status: Status) {
    if (section === 'overview') return
    setRecords((current) => ({ ...current, [section]: current[section].map((row) => row.id === item.id ? { ...row, status } : row) }))
    notify(`Marked ${status.toLowerCase()} for this preview`)
  }

  function remove(item: RecordItem) {
    if (!window.confirm(`Remove “${item.title}” from this preview?`) || section === 'overview') return
    setRecords((current) => ({ ...current, [section]: current[section].filter((row) => row.id !== item.id) }))
    notify('Item removed from this preview')
  }

  function selectSearchResult(result: (typeof searchResults)[number]) {
    setSection(result.section)
    setFilter(result.section === 'articles' ? 'All categories' : 'All status')
    setQuery(result.title)
    setSearchOpen(false)
  }

  const sectionProps = {
    items: filtered,
    query,
    setQuery,
    filter,
    setFilter,
    onNew: () => setModal('new'),
    onEdit: setModal,
    onRemove: remove,
    onStatus: updateStatus,
  }

  const sectionPage = section === 'articles' ? <ArticlesPage {...sectionProps}/> : section === 'users' ? <UsersPage {...sectionProps} onReset={(item) => {
    if (window.confirm(`Prepare a password reset for ${item.title}?`)) notify(`Password reset prepared for ${item.title} (preview only)`)
  }}/> : section === 'branches' ? <BranchesPage {...sectionProps}/> : section === 'services' ? <ServicesPage {...sectionProps}/> : section === 'faqs' ? <FaqsPage {...sectionProps}/> : section === 'testimonials' ? <TestimonialsPage {...sectionProps}/> : <InboxPage {...sectionProps}/>

  return <div className="cms">
    <aside className={`cms-side ${mobileOpen ? 'open' : ''} ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="cms-brand"><img src="/images/nav-logo.png" alt="RPh Drughouse"/><small>CMS</small><button className="cms-iconbtn cms-collapse" aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setSidebarCollapsed(!sidebarCollapsed)}><Menu size={16}/></button></div>
      <nav className="cms-nav" aria-label="Dashboard navigation">{nav.map((group) => <div className="cms-group" key={group.group}><p className="cms-label">{group.group}</p>{group.items.map(({ id, label, icon: Icon }) => <button key={id} title={sidebarCollapsed ? label : undefined} className={`cms-link ${section === id ? 'active' : ''}`} onClick={() => { setSection(id); setQuery(''); setFilter(id === 'articles' ? 'All categories' : 'All status'); setMobileOpen(false) }}><Icon/><span className="cms-nav-text">{label}</span>{id === 'inbox' && <span className="cms-count">2</span>}</button>)}</div>)}</nav>
    </aside>
    <div className={`cms-overlay ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)}/>
    <div className="cms-main">
      <header className="cms-top">
        <button className="cms-iconbtn cms-mobile-trigger" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu/></button>
        <div className="cms-breadcrumb"><span>RPh Drughouse</span><ChevronRight/><strong>{sectionTitle[section]}</strong></div>
        <div className="cms-search-wrap">
          <label className="cms-search"><Search className="cms-search-icon"/><input aria-label="Search content" placeholder="Search anything..." value={query} onFocus={() => setSearchOpen(true)} onBlur={() => setSearchOpen(false)} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true) }} onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false); if (event.key === 'Enter' && searchResults[0]) { event.preventDefault(); selectSearchResult(searchResults[0]) } }}/></label>
          {searchOpen && query.trim() && <div className="cms-search-results" role="listbox" aria-label="Search results">
            {searchResults.length ? searchResults.map((result) => <button key={`${result.section}-${result.id}`} role="option" aria-selected="false" onMouseDown={(event) => event.preventDefault()} onClick={() => selectSearchResult(result)}><span><b>{result.title}</b><small>{result.subtitle}</small></span><em>{sectionTitle[result.section]}</em></button>) : <div className="cms-search-empty">No matching content found.</div>}
          </div>}
        </div>
        <button className="cms-iconbtn" aria-label="Notifications" onClick={() => setSection('inbox')}><Bell/><i className="cms-dot"/></button>
        <div ref={profileRef} className="cms-profile-wrap" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setProfileOpen(false) }}>
          <button className="cms-profile cms-profile-trigger" aria-expanded={profileOpen} aria-haspopup="menu" onKeyDown={(event) => { if (event.key === 'Escape') setProfileOpen(false) }} onClick={() => setProfileOpen(!profileOpen)}><span className="cms-avatar">AU</span><span className="cms-profile-copy"><b>Admin User</b><span>Administrator</span></span><ChevronDown size={14} color="#89948e"/></button>
          {profileOpen && <div className="cms-profile-menu" role="menu"><div className="cms-profile-menu-heading"><b>Admin User</b><span>admin@rphdrughouse.com</span></div><button role="menuitem" onClick={() => { setProfileOpen(false); setSignOutOpen(true) }}><LogOut/> Sign out</button></div>}
        </div>
      </header>
      <main className="cms-body">
        {section === 'overview' ? <OverviewPage records={records} setSection={setSection}/> : sectionPage}
      </main>
    </div>
    {modal && section !== 'overview' && (section === 'articles' ? <ArticleEditor item={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSave={saveRecord}/> : <RecordModal section={section} item={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSave={saveRecord}/>)}
    {signOutOpen && <div className="cms-confirm-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSignOutOpen(false) }}><section className="cms-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="signout-title" aria-describedby="signout-description"><div className="cms-confirm-icon"><LogOut/></div><h2 id="signout-title">Sign out?</h2><p id="signout-description">You’ll be signed out of the admin panel and returned to the RPh Drughouse homepage.</p><div className="cms-confirm-actions"><button className="cms-btn" onClick={() => setSignOutOpen(false)}>Cancel</button><button className="cms-btn primary" onClick={() => router.post('/logout')}>Sign out</button></div></section></div>}
    {toast && <div role="status" className="cms-toast">{toast}</div>}
  </div>
}
