interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
}

export const Button = ({ children, onClick }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
    >
      {children}
    </button>
  )
}
