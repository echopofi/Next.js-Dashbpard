'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Completed', value: 50 },
  { name: 'Remaining', value: 50 },
]

const COLORS = ['#7c3aed', '#e5e7eb']

export default function ProfessionalStatus() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">Your Professional Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Current Level</p>
            <p className="text-sm font-semibold">Expert</p>
            <p className="text-xs text-gray-400 mt-2">Spent</p>
            <p className="text-sm font-semibold">$1,550 / $3,500</p>
          </div>
          <ResponsiveContainer width={100} height={100}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={45}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 bg-violet-50 rounded-lg p-2 flex items-center gap-2">
          <span className="text-xs text-violet-600">🚀 You'll get new Subscription offers</span>
        </div>
        <div className="flex justify-between mt-4 text-center">
          <div>
            <p className="text-sm font-bold">457</p>
            <p className="text-xs text-gray-400">Projects</p>
          </div>
          <div>
            <p className="text-sm font-bold">450</p>
            <p className="text-xs text-gray-400">Completed</p>
          </div>
          <div>
            <p className="text-sm font-bold">12</p>
            <p className="text-xs text-gray-400">Awards</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}