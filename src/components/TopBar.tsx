'use client'

import { Search, MessageSquare, Bell, User } from 'lucide-react'
import { useState } from 'react'

export default function TopBar() {
  const [search, setSearch] = useState('')

  return (
    <div className="h-14 bg-white border-b flex items-center justify-between px-6">
      <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5 w-64">
        <Search size={14} className="text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Dashboard"
          className="bg-transparent text-sm outline-none w-full"
        />
      </div>
      <div className="flex items-center gap-4 text-gray-400">
        <MessageSquare size={18} />
        <div className="relative">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-2 h-2" />
        </div>
        <User size={18} />
      </div>
    </div>
  )
}