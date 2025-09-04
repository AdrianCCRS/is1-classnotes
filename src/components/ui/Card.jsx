import React from 'react'
import { motion } from 'framer-motion'

export const Card = ({ 
  children, 
  title,
  className = '', 
  variant = 'default',
  hoverable = true,
  ...props 
}) => {
  const baseClasses = "rounded-xl border backdrop-blur-sm transition-all duration-300 p-6"
  
  const variants = {
    default: "bg-gray-800/60 border-gray-700 hover:border-blue-500/50 hover:bg-gray-800/80",
    primary: "bg-blue-900/30 border-blue-700/50 hover:border-blue-500 hover:bg-blue-900/50",
    success: "bg-green-900/30 border-green-700/50 hover:border-green-500 hover:bg-green-900/50",
    danger: "bg-red-900/30 border-red-700/50 hover:border-red-500 hover:bg-red-900/50",
    outline: "bg-transparent border-gray-600 hover:border-blue-500/50 hover:bg-gray-800/20"
  }

  const hoverEffect = hoverable ? "hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1" : ""

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${baseClasses} ${variants[variant]} ${hoverEffect} ${className}`}
      {...props}
    >
      {title && (
        <h3 className="text-xl font-semibold text-gray-100 mb-4 flex items-center gap-2">
          {title}
        </h3>
      )}
      {children}
    </motion.div>
  )
}
