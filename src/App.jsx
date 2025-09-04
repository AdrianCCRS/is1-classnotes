import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'

function App() {
  const [activeSection, setActiveSection] = useState('introduction')

  const sections = [
    { id: 'introduction', title: 'Introducción', icon: '📚' },
    { id: 'cascade', title: 'Modelo Cascada', icon: '🌊' },
    { id: 'prototypes', title: 'Modelo Prototipos', icon: '🔧' },
    { id: 'dra', title: 'Modelo DRA', icon: '⚡' },
    { id: 'evolutionary', title: 'Modelo Evolutivo', icon: '🔄' },
    { id: 'spiral', title: 'Modelo Espiral', icon: '🌀' },
    { id: 'v-model', title: 'Ciclo de Vida en V', icon: '📐' },
    { id: 'conclusions', title: 'Conclusiones', icon: '💡' }
  ]

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen min-w-screen overflow-x-hidden flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Background decoration */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-purple-900/10 pointer-events-none"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1)_0%,transparent_50%)] pointer-events-none"></div>
      
      <Header />
      
      <div className="flex flex-1 relative z-10">
        <Sidebar 
          sections={sections} 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        <MainContent activeSection={activeSection} />
      </div>
    </motion.div>
  )
}

export default App
