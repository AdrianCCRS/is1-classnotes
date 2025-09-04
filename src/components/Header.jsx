import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, User, Building2, User2, ChevronDown, ArrowDown, Sparkles } from 'lucide-react'

const Header = () => {
  const scrollToContent = () => {
    const contentElement = document.getElementById('main-content')
    if (contentElement) {
      contentElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <motion.header 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
      <div className="absolute inset-0 backdrop-blur-3xl"></div>
      
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-8 left-8 w-24 h-24 bg-purple-500/20 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-4 right-1/3 w-28 h-28 bg-indigo-500/20 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/3 right-8 w-16 h-16 bg-pink-500/20 rounded-full blur-lg animate-pulse delay-3000"></div>
        <div className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl animate-pulse delay-4000"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Main content container */}
      <div className="relative max-w-6xl mx-auto px-4 py-4 h-full flex items-center">
        <div className="w-full flex gap-6 justify-around items-center min-h-0">

          {/* Left side - Title and Button */}
          <div className="flex flex-col justify-center space-y-6 min-h-0">
            {/* Main title section */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div 
                className="flex items-center justify-start mb-6 gap-8"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-60 animate-pulse"></div>
                  <motion.div 
                    className="relative flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl shadow-2xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <BookOpen className="w-10 h-10 text-white" />
                    
                    {/* Multiple sparkles with different animations */}
                    <motion.div
                      className="absolute -top-3 -right-3"
                      animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
                    </motion.div>
                    
                    <motion.div
                      className="absolute -bottom-2 -left-2"
                      animate={{ rotate: -360, scale: [1, 0.8, 1] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
                    >
                      <Sparkles className="w-4 h-4 text-pink-300 drop-shadow-lg" />
                    </motion.div>
                    
                    <motion.div
                      className="absolute -top-1 -left-3"
                      animate={{ rotate: 360, scale: [1, 1.3, 1] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 1 }}
                    >
                      <Sparkles className="w-3 h-3 text-cyan-300 drop-shadow-lg" />
                    </motion.div>
                  </motion.div>
                </div>
                
                <motion.h1 
                  className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-left leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                    Ingeniería de
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
                    Software I
                  </span>
                </motion.h1>
              </motion.div>
              
              <motion.div 
                className="w-32 h-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full mb-6"
                initial={{ width: 0 }}
                animate={{ width: 128 }}
                transition={{ duration: 1.2, delay: 1 }}
              />
              
              <motion.p 
                className="text-lg text-gray-300 max-w-lg leading-relaxed text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                Explora los modelos fundamentales del desarrollo de software y descubre las metodologías 
                que transforman ideas en soluciones tecnológicas innovadoras.
              </motion.p>
            </motion.div>

            {/* Call to action button */}
            <motion.div
              className="flex flex-col items-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
            >
              <motion.button
                onClick={scrollToContent}
                className="group relative px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-bold text-lg shadow-xl hover:shadow-blue-500/25 transition-all duration-300 mb-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  Comenzar
                  <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.button>
              
              <motion.div
                className="flex items-center text-gray-400 text-sm"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="w-4 h-4" />
                <span className="ml-2">Desliza hacia abajo para explorar</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right side - Info cards */}
          <div className="flex justify-center lg:justify-end">
            <motion.div 
              className="grid grid-cols-1 gap-4 max-w-[320px] w-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              <motion.div 
                className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-all"
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3 }}
              >
                <User className="w-6 h-6 text-blue-300" />
                <div className="text-center">
                  <span className="block text-sm text-gray-400">Profesor</span>
                  <p className="font-semibold text-white text-sm">Jeison Mauricio Delgado González</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-all"
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3 }}
              >
                <Building2 className="w-6 h-6 text-purple-300" />
                <div className="text-center">
                  <span className="block text-sm text-gray-400">Institución</span>
                  <p className="font-semibold text-white text-sm">Universidad Industrial de Santander</p>
                  <p className="text-sm text-gray-300">Escuela de Ingeniería de Sistemas e Informática</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-all"
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3 }}
              >
                <User2 className="w-6 h-6 text-green-300" />
                <div className="text-center">
                  <span className="block text-sm text-gray-400">Estudiante</span>
                  <p className="font-semibold text-white text-sm">Yeison Adrian Caceres Torres</p>
                  <p className="text-sm text-gray-300">2220075</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </motion.header>
  )
}

export default Header
