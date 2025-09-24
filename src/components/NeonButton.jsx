"use client"
import { motion } from "framer-motion"

export const NeonButton = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  ...props
}) => {
  const variants = {
    primary: "bg-transparent border-2 border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-cyber-black",
    secondary: "bg-transparent border-2 border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white",
    accent: "bg-transparent border-2 border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-white",
    danger: "bg-transparent border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl",
  }

  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        rotateX: 5,
        rotateY: 5,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        font-semibold rounded-lg transition-all duration-300
        neon-glow hover:neon-glow transform-3d
        ${className}
      `}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
