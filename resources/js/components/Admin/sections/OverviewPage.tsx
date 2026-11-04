import { Activity, BookOpen, Building2, CircleHelp, FileText, Heart, Inbox, MessageSquare, Plus, Sparkles, Stethoscope, Users } from 'lucide-react'
import type { AdminRecords, Section } from '../../../types/admin'
import StatusPill from '../StatusPill'

type Props = {
  records: AdminRecords
  setSection: (section: Section) => void
}

export default function OverviewPage({ records, setSection }: Props) {
  const publishedArticles = records.articles.filter((item) => item.status === 'Published').length
  const unreadInquiries = records.inbox.filter((item) => item.status === 'Unread').length
  const pendingFranchises = records.inbox.filter((item) => item.category === 'Franchise' && item.status !== 'Resolved').length
  const activeUsers = records.users.filter((item) => item.status === 'Active').length
  const pendingTestimonials = records.testimonials.filter((item) => item.status === 'Pending').length

  const stats = [
    { label: 'Published articles', value: publishedArticles, Icon: FileText, hint: `${records.articles.length} total articles` },
    { label: 'Branches', value: records.branches.length, Icon: Building2, hint: 'Across Iloilo province' },
    { label: 'Services', value: records.services.length, Icon: Stethoscope, hint: 'Shown on your website' },
    { label: 'FAQs', value: records.faqs.length, Icon: CircleHelp, hint: 'Visible on the home page' },
    { label: 'Testimonials', value: records.testimonials.length, Icon: Heart, hint: `${pendingTestimonials} awaiting approval` },
    { label: 'Admin users', value: records.users.length, Icon: Users, hint: `${activeUsers} active accounts` },
    { label: 'Unread inquiries', value: unreadInquiries, Icon: MessageSquare, hint: 'Contact submissions' },
    { label: 'Pending franchises', value: pendingFranchises, Icon: Building2, hint: 'Need a team response' },
  ]

  const quickActions: { label: string; hint: string; section: Section; Icon: typeof Building2 }[] = [
    { label: 'Branch', hint: 'Add a location', section: 'branches', Icon: Building2 },
    { label: 'FAQ', hint: 'Answer a question', section: 'faqs', Icon: CircleHelp },
    { label: 'Service', hint: 'Add a service', section: 'services', Icon: Stethoscope },
  ]

  return <>
    <header className="cms-pagehead">
      <div>
        <h1>Good morning, Admin</h1>
        <p>Here’s what’s happening across your website today.</p>
        <div className="cms-demo"><Sparkles/> Preview data · Changes are held in this browser session</div>
      </div>
      <div className="cms-actions">
        <button className="cms-btn" onClick={() => setSection('inbox')}><Inbox/> View inbox</button>
        <button className="cms-btn primary" onClick={() => setSection('articles')}><Plus/> Create article</button>
      </div>
    </header>

    <div className="cms-stats">
      {stats.map(({ label, value, Icon, hint }) => <div className="cms-stat" key={label}>
        <div className="cms-stat-head"><span>{label}</span><Icon size={16}/></div>
        <strong>{value}</strong>
        <div className="cms-trend">{hint}</div>
      </div>)}
    </div>

    <div className="cms-columns">
      <section className="cms-card">
        <div className="cms-cardhead">
          <div><h2>Recent inquiries</h2><p>Latest messages from your website</p></div>
          <button className="cms-linkbtn" onClick={() => setSection('inbox')}>View inbox →</button>
        </div>
        <div className="cms-table-wrap"><table className="cms-table">
          <thead><tr><th>Sender</th><th>Inquiry</th><th>Received</th><th>Status</th></tr></thead>
          <tbody>{records.inbox.slice(0, 3).map((item) => <tr key={item.id} onClick={() => setSection('inbox')} style={{ cursor: 'pointer' }}>
            <td className="cms-primary">{item.title}</td><td>{item.category}</td><td className="cms-secondary">{item.date}</td><td><StatusPill status={item.status}/></td>
          </tr>)}</tbody>
        </table></div>
      </section>

      <section className="cms-card">
        <div className="cms-cardhead"><div><h2>Content activity</h2><p>Items currently in your CMS</p></div><Activity size={16} color="#84918a"/></div>
        <ul className="cms-recent">
          <li><span className="cms-recent-icon"><BookOpen/></span><div><b>{records.articles.length} articles</b><span>{publishedArticles} published · {records.articles.length - publishedArticles} in draft</span></div></li>
          <li><span className="cms-recent-icon"><CircleHelp/></span><div><b>{records.faqs.length} frequently asked questions</b><span>Ready for your visitors</span></div></li>
          <li><span className="cms-recent-icon"><Heart/></span><div><b>{records.testimonials.length} testimonials</b><span>{pendingTestimonials} awaiting review</span></div></li>
        </ul>
      </section>
    </div>

    <div className="cms-quick">
      {quickActions.map(({ label, hint, section, Icon }) => <button key={section} className="cms-btn" onClick={() => setSection(section)}>
        <Icon size={17}/><span><b>New {label}</b><span>{hint}</span></span><Plus size={14} style={{ marginLeft: 'auto' }}/>
      </button>)}
    </div>
  </>
}
