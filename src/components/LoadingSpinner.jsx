export const LoadingSpinner = ({ size = "md", className = "" }) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        <div className="absolute inset-0 border-4 border-transparent border-t-neon-blue rounded-full animate-spin neon-glow"></div>
        <div
          className="absolute inset-2 border-4 border-transparent border-t-neon-purple rounded-full animate-spin neon-glow"
          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
        ></div>
        <div
          className="absolute inset-4 border-4 border-transparent border-t-neon-pink rounded-full animate-spin neon-glow"
          style={{ animationDuration: "2s" }}
        ></div>
      </div>
    </div>
  )
}
