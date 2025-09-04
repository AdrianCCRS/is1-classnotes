import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Introduction from './sections/Introduction'
import CascadeModel from './sections/CascadeModel'
import PrototypesModel from './sections/PrototypesModel'
import DRAModel from './sections/DRAModel'
import EvolutionaryModel from './sections/EvolutionaryModel'
import SpiralModel from './sections/SpiralModel'
import VModel from './sections/VModel'
import Conclusions from './sections/Conclusions'

const MainContent = ({ activeSection }) => {
  const renderContent = () => {
    switch (activeSection) {
      case 'introduction':
        return <Introduction />
      case 'cascade':
        return <CascadeModel />
      case 'prototypes':
        return <PrototypesModel />
      case 'dra':
        return <DRAModel />
      case 'evolutionary':
        return <EvolutionaryModel />
      case 'spiral':
        return <SpiralModel />
      case 'v-model':
        return <VModel />
      case 'conclusions':
        return <Conclusions />
      default:
        return <Introduction />
    }
  }

  return (
    <main id="main-content" className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-6xl mx-auto p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ 
              duration: 0.4, 
              ease: [0.4, 0, 0.2, 1],
              scale: { duration: 0.3 }
            }}
            className="min-h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}

export default MainContent
