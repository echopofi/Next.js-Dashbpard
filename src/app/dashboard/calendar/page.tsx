'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar } from 'lucide-react'

const fetchEvents = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
  return response.json()
}

export default function CalendarPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })

  if (isLoading) return <div className="text-sm text-gray-400">Loading events...</div>
  if (error) return <div className="text-sm text-red-400">Failed to load events.</div>

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">Calendar</h2>
      <div className="grid grid-cols-2 gap-4">
        {data?.map((event: { id: number; title: string; completed: boolean }) => (
          <Card key={event.id}>
            <CardContent className="pt-4 flex items-start gap-3">
              <Calendar size={16} className="text-violet-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium capitalize">{event.title}</p>
                <p className={`text-xs mt-1 ${event.completed ? 'text-green-500' : 'text-orange-400'}`}>
                  {event.completed ? 'Completed' : 'Pending'}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}