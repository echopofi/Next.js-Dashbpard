'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'

const fetchMessages = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
  return response.json()
}

export default function MessagesPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['messages'],
    queryFn: fetchMessages,
  })

  if (isLoading) return <div className="text-sm text-gray-400">Loading messages...</div>
  if (error) return <div className="text-sm text-red-400">Failed to load messages.</div>

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">Messages</h2>
      {data?.map((message: { id: number; title: string; body: string }) => (
        <Card key={message.id}>
          <CardContent className="pt-4">
            <p className="text-sm font-medium capitalize">{message.title}</p>
            <p className="text-xs text-gray-400 mt-1">{message.body}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}