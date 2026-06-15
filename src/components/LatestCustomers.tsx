'use client'

import { useQuery } from '@tanstack/react-query'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const fetchCustomers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  return response.json()
}

export default function LatestCustomers() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['customers'],
    queryFn: fetchCustomers,
  })

  if (isLoading) return <Card className="p-4 text-sm text-gray-400">Loading customers...</Card>
  if (error) return <Card className="p-4 text-sm text-red-400">Failed to load customers.</Card>

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-semibold">Latest Customers</CardTitle>
        <span className="text-xs text-violet-600 cursor-pointer">View All</span>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {data?.slice(0, 4).map((customer: { id: number; name: string; email: string }) => (
          <div key={customer.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="text-xs bg-violet-100 text-violet-600">
                  {customer.name.split(' ').map((n: string) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs font-medium">{customer.name}</p>
                <p className="text-xs text-gray-400">{customer.email}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}