'use client'

import { Home, MapPin, Cloud, MessageSquare, Calendar, Bookmark, Share2 } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
  { icon: MapPin, label: 'Locations', href: '/dashboard/locations' },
  { icon: Cloud, label: 'Cloud Storage', href: '#' },
  { icon: MessageSquare, label: 'Messages', href: '/dashboard/messages', badge: 10 },
  { icon: Calendar, label: 'Calendar', href: '/dashboard/calendar' },
  { icon: Bookmark, label: 'Saved', href: '#' },
  { icon: Share2, label: 'Shared Files', href: '#' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 min-h-screen bg-white border-r flex flex-col p-4 gap-2">
      <div className="flex items-center gap-2 mb-6 px-2">
        <div className="w-6 h-6 bg-violet-600 rounded" />
        <span className="font-bold text-sm">Dashboard</span>
      </div>
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm w-full text-left transition-colors ${
            pathname === item.href
              ? 'bg-violet-100 text-violet-600 font-medium'
              : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          <item.icon size={16} />
          <span>{item.label}</span>
          {item.badge && (
            <span className="ml-auto bg-violet-600 text-white text-xs rounded-full px-1.5 py-0.5">
              {item.badge}
            </span>
          )}
        </Link>
      ))}
    </aside>
  )
}