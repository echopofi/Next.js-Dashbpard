'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin } from 'lucide-react'

const fetchLocations = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  return response.json()
}

export default function LocationsPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['locations'],
    queryFn: fetchLocations,
  })

  if (isLoading) return <div className="text-sm text-gray-400">Loading locations...</div>
  if (error) return <div className="text-sm text-red-400">Failed to load locations.</div>

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">Locations</h2>
      <div className="grid grid-cols-2 gap-4">
        {data?.map((user: { id: number; name: string; address: { city: string; street: string } }) => (
          <Card key={user.id}>
            <CardContent className="pt-4 flex items-start gap-3">
              <MapPin size={16} className="text-violet-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-gray-400">{user.address.street}, {user.address.city}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}