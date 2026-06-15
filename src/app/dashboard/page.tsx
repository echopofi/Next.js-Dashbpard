import LatestCustomers from '@/components/LatestCustomers'
import EarningsChart from '@/components/EarningsChart'
import StatsCards from '@/components/StatsCards'
import CampaignEarnings from '@/components/CampaignEarnings'
import ProfessionalStatus from '@/components/ProfessionalStatus'

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-4 flex flex-col gap-4">
        <LatestCustomers />
        <ProfessionalStatus />
      </div>
      <div className="col-span-5 flex flex-col gap-4">
        <EarningsChart />
        <StatsCards />
      </div>
      <div className="col-span-3 flex flex-col gap-4">
        <CampaignEarnings />
      </div>
    </div>
  )
}