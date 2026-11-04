export type Section = 'overview' | 'articles' | 'branches' | 'services' | 'faqs' | 'testimonials' | 'inbox' | 'users'
export type Status = 'Published' | 'Draft' | 'Archived' | 'Pending' | 'In Progress' | 'Resolved' | 'Unread' | 'Read' | 'Active' | 'Inactive' | 'Hidden'
export type RecordItem = { id: number; title: string; subtitle: string; category: string; status: Status; date: string; detail?: string; image?: string; mapUrl?: string }

export type AdminRecords = typeof import('../data/admin').seed
export const sectionTitle: Record<Section, string> = { overview: 'Dashboard', articles: 'Articles', branches: 'Branches', services: 'Services', faqs: 'FAQs', testimonials: 'Testimonials', inbox: 'Inbox', users: 'Users' }
