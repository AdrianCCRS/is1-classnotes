import React from 'react'
import { motion } from 'framer-motion'

export const Timeline = ({ items, className = '' }) => (
  <div className={`relative ${className}`}>
    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
    <div className="space-y-6">
      {items.map((item, index) => (
        <TimelineItem key={index} {...item} index={index} />
      ))}
    </div>
  </div>
)

const TimelineItem = ({ 
  icon, 
  title, 
  description, 
  number, 
  children,
  isActive = false,
  className = '' 
}) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    className={`relative flex items-start space-x-4 ${className}`}
  >
    <div className={`
      relative z-10 flex items-center justify-center
      w-16 h-16 rounded-full border-4
      font-bold text-sm
      transition-all duration-300
      ${isActive 
        ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/30' 
        : 'bg-gray-800 border-gray-600 text-gray-300 hover:border-blue-500'
      }
    `}>
      {icon || number}
    </div>
    
    <div className="flex-1 min-w-0 pb-8">
      <div className="bg-gray-800/60 backdrop-blur-sm rounded-lg border border-gray-700 p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
        <h4 className="text-lg font-semibold text-gray-100 mb-2">{title}</h4>
        {description && (
          <p className="text-gray-400 mb-4">{description}</p>
        )}
        {children}
      </div>
    </div>
  </motion.div>
)
