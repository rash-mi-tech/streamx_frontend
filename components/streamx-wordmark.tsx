interface StreamXWordmarkProps {
  className?: string
}

export function StreamXWordmark({ className = "" }: StreamXWordmarkProps) {
  return (
    <span className={`inline-flex items-baseline font-bebas-neue leading-none tracking-tight ${className}`}>
      <span className="text-white">STREAM</span>
      <span className="-skew-x-12 text-red-600">X</span>
    </span>
  )
}
