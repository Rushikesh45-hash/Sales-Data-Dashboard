interface CardProps {
  children: React.ReactNode
}

export const Card = ({ children }: CardProps) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      {children}
    </div>
  )
}
