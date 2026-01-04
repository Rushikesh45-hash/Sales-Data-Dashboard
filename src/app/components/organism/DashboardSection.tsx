"use client"

import { useState } from "react"
import { salesData } from "@/data/salesData"
import { Button } from "../atoms/Button"
import { Card } from "../atoms/Card"
import { FilterInput } from "../molecules/FilterInput"
import { SalesChart } from "../molecules/SalesChart"

export const DashboardSection = () => {
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar")
  const [threshold, setThreshold] = useState("")

  const filteredData = salesData.filter(
    (item) => threshold === "" || item.sales >= Number(threshold)
  )

  return (
    <Card>
      <h1 className="mb-4 text-2xl font-bold">Sales Dashboard</h1>

      <div className="mb-4 flex gap-2">
        <Button onClick={() => setChartType("bar")}>Bar</Button>
        <Button onClick={() => setChartType("line")}>Line</Button>
        <Button onClick={() => setChartType("pie")}>Pie</Button>
      </div>

      <div className="mb-4">
        <FilterInput
          threshold={threshold}
          setThreshold={setThreshold}
        />
      </div>

      <SalesChart type={chartType} data={filteredData} />
    </Card>
  )
}
