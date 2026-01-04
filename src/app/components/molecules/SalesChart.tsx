"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts"

import type { SalesData } from "@/data/salesData"

interface Props {
  type: "bar" | "line" | "pie"
  data: SalesData[]
}

const COLORS = ["#2563eb", "#16a34a", "#f59e0b"]

export const SalesChart = ({ type, data }: Props) => {
  if (type === "line") {
    return (
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line dataKey="sales" stroke="#2563eb" />
      </LineChart>
    )
  }

  if (type === "pie") {
    return (
      <PieChart width={400} height={300}>
        <Pie
          data={data as unknown as Record<string, number>[]}
          dataKey="sales"
          nameKey="year"
          outerRadius={100}
        >
          {data.map((_, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    )
  }

  return (
    <BarChart width={500} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="year" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="sales" fill="#2563eb" />
    </BarChart>
  )
}
