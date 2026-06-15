import { Card, CardContent } from '@/components/ui/card'
import { Users, Shield, Package } from 'lucide-react'

const stats = [
  { icon: Users, label: 'Total Connections', value: '2,140', change: '+45%', color: 'text-cyan-500' },
  { icon: Shield, label: 'Security', value: '100%', change: '+55%', color: 'text-orange-500' },
  { icon: Package, label: 'Total Items', value: '140', change: '+15%', color: 'text-violet-500' },
]

export default function StatsCards() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="pt-4">
            <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mb-3 ${stat.color}`}>
              <stat.icon size={16} />
            </div>
            <p className="text-xs text-gray-400">{stat.label}</p>
            <p className="text-xl font-bold">{stat.value}</p>
            <p className="text-xs text-green-500 mt-1">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}