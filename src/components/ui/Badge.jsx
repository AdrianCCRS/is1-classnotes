import React from 'react'
import { motion } from 'framer-motion'

export const Badge = ({ 
  children, 
  variant = 'default',
  size = 'md',
  className = '',
  ...props 
}) => {
  const variants = {
    default: "bg-gray-700 text-gray-300 border-gray-600",
    primary: "bg-blue-600 text-white border-blue-500",
    success: "bg-green-600 text-white border-green-500",
    warning: "bg-yellow-600 text-white border-yellow-500",
    danger: "bg-red-600 text-white border-red-500",
    outline: "bg-transparent text-gray-300 border-gray-600"
  }

  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base"
  }

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        inline-flex items-center justify-center
        rounded-full border font-medium
        transition-all duration-200
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.span>
  )
}
