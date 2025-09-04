import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const Sidebar = ({ sections, activeSection, onSectionChange }) => {
  return (
    <aside className="w-80 bg-gradient-to-b from-gray-900/95 to-gray-800/95 backdrop-blur-xl border-r border-gray-700/50 sticky top-0 h-screen overflow-y-auto shadow-2xl">
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Contenido
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </motion.div>

        <nav>
          <ul className="space-y-2">
            {sections.map((section, index) => (
              <motion.li
                key={section.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <button
                  className={`
                    group w-full p-4 text-left cursor-pointer rounded-xl 
                    flex items-center justify-between transition-all duration-300
                    hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20
                    ${activeSection === section.id 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 border border-blue-400/50' 
                      : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 border border-transparent hover:border-blue-500/30'
                    }
                  `}
                  onClick={() => onSectionChange(section.id)}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl transform transition-transform duration-300 group-hover:scale-110">
                      {section.icon}
                    </span>
                    <span className="font-medium">{section.title}</span>
                  </div>
                  
                  <ChevronRight 
                    className={`
                      w-5 h-5 transition-all duration-300 
                      ${activeSection === section.id 
                        ? 'rotate-90 text-white' 
                        : 'text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1'
                      }
                    `} 
                  />
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-4 bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl border border-gray-700/50"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Progreso</span>
            <span className="text-sm text-blue-400">
              {sections.findIndex(s => s.id === activeSection) + 1} / {sections.length}
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ 
                width: `${((sections.findIndex(s => s.id === activeSection) + 1) / sections.length) * 100}%` 
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>
      </div>
    </aside>
  )
}

export default Sidebar
