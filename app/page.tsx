import { Activity, CreditCard, HardDrive, Server } from "lucide-react"
import { StatsCard } from "@/components/dashboard/stats-card"
import { CpuUsageChart } from "@/components/dashboard/cpu-usage-chart"
import { CostChart } from "@/components/dashboard/cost-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Instances"
          value="12"
          description="2 stopped"
          icon={Server}
          trend="up"
          trendValue="2"
        />
        <StatsCard
          title="Active Buckets"
          value="24"
          description="+1 from last month"
          icon={HardDrive}
          trend="neutral"
        />
        <StatsCard
          title="Monthly Cost"
          value="$1,234.56"
          description="+15% from last month"
          icon={CreditCard}
          trend="down"
          trendValue="15%"
        />
        <StatsCard
          title="Health Status"
          value="98.2%"
          description="All systems operational"
          icon={Activity}
          trend="up"
          trendValue="0.1%"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <CpuUsageChart />
        </div>
        <div className="col-span-3">
          <CostChart />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <RecentActivity />
            </CardContent>
          </Card>
        </div>
        <div className="col-span-3">
          {/* Placeholder for another widget or just empty for now */}
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                <button className="flex w-full items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                  Launch New Instance
                </button>
                <button className="flex w-full items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                  Create S3 Bucket
                </button>
                <button className="flex w-full items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                  Manage Users
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
