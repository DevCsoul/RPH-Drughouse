import type { RecordItem, Section } from '../types/admin'
import { Building2, CircleHelp, FileText, Heart, Inbox, LayoutDashboard, Stethoscope, Users } from 'lucide-react'
export const seed: Record<Exclude<Section, 'overview'>, RecordItem[]> = {
  articles: [
    { id: 1, title: 'New RPh Drughouse branch opens in Jaro', subtitle: 'A new neighborhood pharmacy in Iloilo City', category: 'News & Updates', status: 'Published', date: '2026-10-28' },
    { id: 2, title: 'Free blood pressure checks every Saturday', subtitle: 'Community health services at your local branch', category: 'News & Updates', status: 'Published', date: '2026-10-21' },
    { id: 3, title: 'Franchise applications now open for 2027', subtitle: 'Build a healthier community with us', category: 'News & Updates', status: 'Draft', date: '2026-10-14' },
    { id: 4, title: 'How to store medicines safely at home', subtitle: 'Simple steps to protect your family', category: 'Health Tips', status: 'Published', date: '2026-10-09' },
  ],
  branches: [
    { id: 11, title: 'Jaro Central', subtitle: 'Jaro, Iloilo City · (033) 329 0142', category: 'Iloilo', status: 'Published', date: 'Mon–Sun · 8:00 AM–9:00 PM' },
    { id: 12, title: 'Mandurriao', subtitle: 'Mandurriao, Iloilo City · (033) 320 7821', category: 'Iloilo', status: 'Published', date: 'Mon–Sat · 8:00 AM–8:00 PM' },
    { id: 13, title: 'Pavia Town Center', subtitle: 'Pavia, Iloilo · (033) 327 4408', category: 'Iloilo', status: 'Draft', date: 'Daily · 9:00 AM–8:00 PM' },
  ],
  services: [
    { id: 21, title: 'Prescription medicines', subtitle: 'Reliable access to your essential medicines.', category: 'Pharmacy', status: 'Published', date: '01' },
    { id: 22, title: 'Health consultations', subtitle: 'Friendly guidance from our pharmacy team.', category: 'Care', status: 'Published', date: '02' },
    { id: 23, title: 'Blood pressure checks', subtitle: 'Quick, convenient checks at selected branches.', category: 'Wellness', status: 'Published', date: '03' },
  ],
  faqs: [
    { id: 31, title: 'How can I find an RPh Drughouse branch near me?', subtitle: 'Use the branch locations section to find your nearest store.', category: 'Branches', status: 'Published', date: 'Updated Oct 20' },
    { id: 32, title: 'How do I apply for a franchise?', subtitle: 'Send an inquiry through our franchise form and our team will be in touch.', category: 'Franchise', status: 'Published', date: 'Updated Oct 18' },
    { id: 33, title: 'Can I ask about medicine availability?', subtitle: 'Call your preferred branch for current product availability.', category: 'Services', status: 'Draft', date: 'Updated Oct 15' },
  ],
  testimonials: [
    { id: 41, title: 'Maria Santos', subtitle: 'The staff are always kind and helpful. I feel cared for every time I visit.', category: '★★★★★', status: 'Published', date: 'Oct 26, 2026' },
    { id: 42, title: 'Ramon Dela Cruz', subtitle: 'Convenient location and friendly service for our whole family.', category: '★★★★★', status: 'Pending', date: 'Oct 25, 2026' },
  ],
  inbox: [
    { id: 61, title: 'Ana Reyes', subtitle: 'Do you have a branch in Oton? · “I’d like to know if…”', category: 'Contact', status: 'Unread', date: 'Today, 10:42 AM' },
    { id: 62, title: 'Miguel Torres', subtitle: 'Interested in a franchise · “I’m interested in opening…”', category: 'Franchise', status: 'Pending', date: 'Today, 9:15 AM' },
    { id: 63, title: 'Joanna Lim', subtitle: 'Medicine availability · “Could you let me know…”', category: 'Contact', status: 'In Progress', date: 'Yesterday' },
    { id: 64, title: 'Paolo Garcia', subtitle: 'Partnership inquiry · “Our community group…”', category: 'Contact', status: 'Resolved', date: 'Nov 1, 2026' },
  ],
  users: [
    { id: 71, title: 'Admin User', subtitle: 'admin@rphdrughouse.com', category: 'Admin', status: 'Active', date: 'Aug 16, 2026' },
    { id: 72, title: 'Grace Lim', subtitle: 'grace@rphdrughouse.com', category: 'Staff', status: 'Active', date: 'Sep 02, 2026' },
    { id: 73, title: 'Mark Tan', subtitle: 'mark@rphdrughouse.com', category: 'Staff', status: 'Inactive', date: 'Sep 18, 2026' },
  ],
}


export const nav: { group: string; items: { id: Section; label: string; icon: typeof LayoutDashboard }[] }[] = [
  { group: 'OVERVIEW', items: [{ id: 'overview', label: 'Dashboard', icon: LayoutDashboard }] },
  { group: 'CONTENT MANAGEMENT', items: [
    { id: 'articles', label: 'Articles', icon: FileText }, { id: 'branches', label: 'Branches', icon: Building2 },
    { id: 'services', label: 'Services', icon: Stethoscope }, { id: 'faqs', label: 'FAQs', icon: CircleHelp }, { id: 'testimonials', label: 'Testimonials', icon: Heart },
  ] },
  { group: 'COMMUNICATION', items: [{ id: 'inbox', label: 'Inbox', icon: Inbox }] },
  { group: 'ACCESS', items: [{ id: 'users', label: 'Users', icon: Users }] },
]
