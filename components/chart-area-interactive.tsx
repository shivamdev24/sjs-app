// "use client";

// import * as React from "react";
// import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import {
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
//   type ChartConfig,
// } from "@/components/ui/chart";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// import { useIsMobile } from "@/hooks/use-mobile";

// interface ChartData {
//   month: string;
//   revenue: number;
//   orders: number;
// }

// interface ChartAreaInteractiveProps {
//   data: ChartData[];
// }

// const chartConfig = {
//   revenue: {
//     label: "Revenue",
//     color: "var(--primary)",
//   },
//   orders: {
//     label: "Orders",
//     color: "var(--chart-2)",
//   },
// } satisfies ChartConfig;

// export function ChartAreaInteractive({ data }: ChartAreaInteractiveProps) {
//   const isMobile = useIsMobile();

//   const [timeRange, setTimeRange] = React.useState("6m");

//   React.useEffect(() => {
//     if (isMobile) {
//       setTimeRange("6m");
//     }
//   }, [isMobile]);

//   const filteredData = React.useMemo(() => {
//     if (timeRange === "6m") {
//       return data;
//     }

//     const months = timeRange === "30d" ? 1 : 1;

//     return data.slice(-months);
//   }, [data, timeRange]);

//   const currencyFormatter = new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   });

//   return (
//     <Card className="@container/card">
//       <CardHeader>
//         <CardTitle>Revenue Overview</CardTitle>

//         <CardDescription>Paid order revenue over time</CardDescription>

//         <CardAction>
//           <ToggleGroup
//             type="single"
//             value={timeRange}
//             onValueChange={(value) => {
//               if (value) setTimeRange(value);
//             }}
//             variant="outline"
//             className="hidden @[767px]/card:flex"
//           >
//             <ToggleGroupItem value="6m">Last 6 months</ToggleGroupItem>

//             <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>

//             <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
//           </ToggleGroup>

//           <Select value={timeRange} onValueChange={setTimeRange}>
//             <SelectTrigger
//               className="w-36 @[767px]/card:hidden"
//               size="sm"
//               aria-label="Select revenue period"
//             >
//               <SelectValue />
//             </SelectTrigger>

//             <SelectContent>
//               <SelectItem value="6m">Last 6 months</SelectItem>
//               <SelectItem value="30d">Last 30 days</SelectItem>
//               <SelectItem value="7d">Last 7 days</SelectItem>
//             </SelectContent>
//           </Select>
//         </CardAction>
//       </CardHeader>

//       <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
//         <ChartContainer
//           config={chartConfig}
//           className="aspect-auto h-[280px] w-full"
//         >
//           <AreaChart data={filteredData}>
//             <defs>
//               <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
//                 <stop
//                   offset="5%"
//                   stopColor="var(--color-revenue)"
//                   stopOpacity={0.8}
//                 />

//                 <stop
//                   offset="95%"
//                   stopColor="var(--color-revenue)"
//                   stopOpacity={0.05}
//                 />
//               </linearGradient>
//             </defs>

//             <CartesianGrid vertical={false} />

//             <XAxis
//               dataKey="month"
//               tickLine={false}
//               axisLine={false}
//               tickMargin={8}
//             />

//             <ChartTooltip
//               cursor={false}
//               content={
//                 <ChartTooltipContent
//                   formatter={(value) => currencyFormatter.format(Number(value))}
//                 />
//               }
//             />

//             <Area
//               dataKey="revenue"
//               type="monotone"
//               fill="url(#revenueGradient)"
//               stroke="var(--color-revenue)"
//               strokeWidth={2}
//             />
//           </AreaChart>
//         </ChartContainer>
//       </CardContent>
//     </Card>
//   );
// }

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
import { useIsMobile } from "@/hooks/use-mobile";

interface ChartData {
  month: string;
  revenue: number;
  orders: number;
}

interface ChartAreaInteractiveProps {
  data: ChartData[];
}

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--primary)",
  },
  orders: {
    label: "Orders",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function ChartAreaInteractive({ data }: ChartAreaInteractiveProps) {
  const isMobile = useIsMobile();

  const [timeRange, setTimeRange] = React.useState("6m");

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("6m");
    }
  }, [isMobile]);

  const filteredData = React.useMemo(() => {
    switch (timeRange) {
      case "30d":
        return data.slice(-1);
      case "7d":
        return data.slice(-1);
      case "6m":
      default:
        return data;
    }
  }, [data, timeRange]);

  const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>

        <CardDescription>Paid order revenue over time</CardDescription>

        <CardAction>
          <ToggleGroup
            value={[timeRange]}
            onValueChange={(values) => {
              if (values.length > 0) {
                setTimeRange(values[values.length - 1]);
              }
            }}
            variant="outline"
            className="hidden @[767px]/card:flex"
          >
            <ToggleGroupItem value="6m">Last 6 months</ToggleGroupItem>

            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>

            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>

          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value !== null) {
                setTimeRange(value);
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
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0.8}
                />

                <stop
                  offset="95%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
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
              type="monotone"
              fill="url(#revenueGradient)"
              stroke="var(--color-revenue)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
