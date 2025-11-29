"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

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
  { service: "EC2", cost: 450 },
  { service: "RDS", cost: 320 },
  { service: "S3", cost: 150 },
  { service: "Lambda", cost: 80 },
  { service: "CloudFront", cost: 120 },
]

const chartConfig = {
  cost: {
    label: "Cost ($)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function CostChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Cost Distribution</CardTitle>
        <CardDescription>Cost breakdown by service</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="service"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="cost" fill="var(--color-cost)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
