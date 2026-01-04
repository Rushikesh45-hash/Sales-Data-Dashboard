interface InputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export const Input = ({ value, onChange, placeholder }: InputProps) => {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}
