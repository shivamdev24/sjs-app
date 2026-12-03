"use client";

import * as React from "react";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface ChartData {
  date: string;
  revenue: number;
  orders: number;
}

interface ChartAreaInteractiveProps {
  data: ChartData[];
}

type TimeRange = "6m" | "30d" | "7d";

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

function getDayLabel(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function ChartAreaInteractive({ data }: ChartAreaInteractiveProps) {
  const [timeRange, setTimeRange] = React.useState<TimeRange>("6m");

  const filteredData = React.useMemo(() => {
    const today = new Date();

    const endDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    // Last 7 or 30 days: show daily revenue.
    if (timeRange === "7d" || timeRange === "30d") {
      const days = timeRange === "7d" ? 7 : 30;

      const startDate = new Date(endDate);
      startDate.setUTCDate(startDate.getUTCDate() - (days - 1));

      const startKey = getDateKey(startDate);
      const endKey = getDateKey(endDate);

      return data
        .filter((item) => item.date >= startKey && item.date <= endKey)
        .map((item) => ({
          ...item,
          label: getDayLabel(item.date),
        }));
    }

    // Last 6 months: group daily records into months.
    const monthlyMap = new Map<
      string,
      {
        label: string;
        revenue: number;
        orders: number;
      }
    >();

    for (const item of data) {
      const monthKey = item.date.slice(0, 7);

      const existing = monthlyMap.get(monthKey);

      if (existing) {
        existing.revenue += item.revenue;
        existing.orders += item.orders;
      } else {
        monthlyMap.set(monthKey, {
          label: getMonthLabel(new Date(`${item.date}T00:00:00Z`)),
          revenue: item.revenue,
          orders: item.orders,
        });
      }
    }

    return Array.from(monthlyMap.values());
  }, [data, timeRange]);

  const description = {
    "6m": "Monthly paid revenue for the last six months",
    "30d": "Daily paid revenue for the last 30 days",
    "7d": "Daily paid revenue for the last seven days",
  }[timeRange];

  return (
    <Card className="@container/card overflow-hidden">
      <CardHeader className="gap-2 sm:flex-row sm:items-center">
        <div className="grid flex-1 gap-1">
          <CardTitle>Revenue Overview</CardTitle>

          <CardDescription>{description}</CardDescription>
        </div>

        <CardAction>
          {/* Desktop filters */}

          <ToggleGroup
            value={[timeRange]}
            onValueChange={(values) => {
              if (values.length > 0) {
                setTimeRange(values[0] as TimeRange);
              }
            }}
            variant="outline"
            className="hidden @[767px]/card:flex"
          >
            <ToggleGroupItem value="6m">6 Months</ToggleGroupItem>

            <ToggleGroupItem value="30d">30 Days</ToggleGroupItem>

            <ToggleGroupItem value="7d">7 Days</ToggleGroupItem>
          </ToggleGroup>

          {/* Mobile filters */}
          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value) {
                setTimeRange(value as TimeRange);
              }
            }}
          >
            <SelectTrigger
              className="w-36 @[767px]/card:hidden"
              size="sm"
              aria-label="Select revenue period"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="6m">Last 6 months</SelectItem>

              <SelectItem value="30d">Last 30 days</SelectItem>

              <SelectItem value="7d">Last 7 days</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[280px] w-full"
        >
          <AreaChart
            data={filteredData}
            margin={{
              left: 12,
              right: 12,
              top: 10,
            }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--chart-2)"
                  stopOpacity={0.45}
                />
                <stop
                  offset="55%"
                  stopColor="var(--chart-3)"
                  stopOpacity={0.2}
                />
                <stop
                  offset="100%"
                  stopColor="var(--chart-4)"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              className="stroke-muted"
            />

            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={20}
            />

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value) => currencyFormatter.format(Number(value))}
                />
              }
            />

            <Area
              dataKey="revenue"
              name="Revenue"
              type="monotone"
              fill="url(#revenueGradient)"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 6,
                fill: "var(--chart-2)",
                stroke: "var(--background)",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ChartContainer>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[var(--chart-1)]" />
            <span className="size-2.5 rounded-full bg-[var(--chart-2)]" />
            <span className="size-2.5 rounded-full bg-[var(--chart-3)]" />
            <span className="text-xs font-medium text-foreground">
              Paid Revenue
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">
              {filteredData.length} data points
            </span>

            <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
              {timeRange === "6m" ? "Monthly" : "Daily"}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
