export default function TextGradient({ children, className = '' }) {
  return (
    <span className={`gradient-text ${className}`}>
      {children}
    </span>
  )
}
