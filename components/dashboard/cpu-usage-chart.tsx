"use client"

import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { time: "00:00", cpu: 12 },
  { time: "01:00", cpu: 15 },
  { time: "02:00", cpu: 18 },
  { time: "03:00", cpu: 14 },
  { time: "04:00", cpu: 10 },
  { time: "05:00", cpu: 12 },
  { time: "06:00", cpu: 25 },
  { time: "07:00", cpu: 45 },
  { time: "08:00", cpu: 60 },
  { time: "09:00", cpu: 75 },
  { time: "10:00", cpu: 80 },
  { time: "11:00", cpu: 70 },
]

const chartConfig = {
  cpu: {
    label: "CPU Usage",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function CpuUsageChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CPU Usage</CardTitle>
        <CardDescription>Average CPU usage over the last 12 hours</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 5)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="cpu"
              type="natural"
              stroke="var(--color-cpu)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
