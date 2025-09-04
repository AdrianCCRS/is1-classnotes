import React from 'react'
import { motion } from 'framer-motion'

export const Section = ({ 
  children, 
  title, 
  icon,
  subtitle,
  className = '',
  delay = 0 
}) => (
  <motion.section
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className={`
      bg-gradient-to-br from-gray-800/60 to-gray-900/60
      backdrop-blur-sm rounded-2xl border border-gray-700/50
      p-8 shadow-2xl hover:shadow-blue-500/10
      transition-all duration-500 hover:border-blue-500/30
      ${className}
    `}
  >
    {title && (
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          {icon && <span className="text-3xl">{icon}</span>}
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
            {subtitle}
          </p>
        )}
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4"></div>
      </div>
    )}
    {children}
  </motion.section>
)
