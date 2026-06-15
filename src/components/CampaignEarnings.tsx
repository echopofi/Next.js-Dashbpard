'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Earnings', value: 60 },
  { name: 'Expenses', value: 40 },
]

const COLORS = ['#f97316', '#a78bfa']

export default function CampaignEarnings() {
  return (
    <Card className="bg-violet-700 text-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-white">Campaign Earnings</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={150}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-between mt-2">
          <div>
            <p className="text-xs text-violet-300">Earnings</p>
            <p className="text-sm font-bold">$15.5k</p>
            <p className="text-xs text-green-400">↑ 7%</p>
          </div>
          <div>
            <p className="text-xs text-violet-300">Expenses</p>
            <p className="text-sm font-bold">$11.4k</p>
            <p className="text-xs text-red-400">↑ 14%</p>
          </div>
        </div>
        <div className="mt-4 bg-violet-600 rounded-lg p-3">
          <p className="text-xs font-semibold">Need More Ideas?</p>
          <p className="text-xs text-violet-300 mt-1">Upgrade to pro max for added benefits.</p>
          <button className="mt-2 bg-orange-400 text-white text-xs px-3 py-1 rounded-lg">
            Upgrade Now
          </button>
        </div>
      </CardContent>
    </Card>
  )
}