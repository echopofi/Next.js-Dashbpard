'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const fetchEarnings = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=12')
  const data = await response.json()
  return data.map((post: { id: number; title: string }, index: number) => ({
    month: `Q${index + 1}`,
    earnings: Math.floor(Math.random() * 400) + 200,
  }))
}

export default function EarningsChart() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['earnings'],
    queryFn: fetchEarnings,
  })

  if (isLoading) return <Card className="p-4 text-sm text-gray-400">Loading chart...</Card>
  if (error) return <Card className="p-4 text-sm text-red-400">Failed to load chart.</Card>

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Total Earnings</p>
            <p className="text-xl font-bold">500k</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Period</p>
            <p className="text-sm font-semibold">1 Month</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Upcoming Projects</p>
            <p className="text-xl font-bold">245</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart data={data}>
            <XAxis dataKey="month" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="earnings" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="earnings" stroke="#f97316" dot={false} strokeWidth={2} />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}