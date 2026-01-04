import { Input } from "../atoms/Input"

interface FilterInputProps {
  threshold: string
  setThreshold: (value: string) => void
}

export const FilterInput = ({
  threshold,
  setThreshold,
}: FilterInputProps) => {
  return (
    <Input
      value={threshold}
      onChange={setThreshold}
      placeholder="Enter sales threshold"
    />
  )
}
