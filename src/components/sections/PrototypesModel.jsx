import React from 'react'
import { motion } from 'framer-motion'
import { Settings, Zap, RotateCcw, DollarSign, CheckCircle, XCircle } from 'lucide-react'

const PrototypesModel = () => {
  const characteristics = [
    {
      icon: "🔧",
      title: "Aplicación Funcional",
      description: "El prototipo es una aplicación que funciona y permite interacción real con el usuario"
    },
    {
      icon: "⚡",
      title: "Creación Rápida",
      description: "Los prototipos se desarrollan con rapidez para obtener feedback temprano"
    },
    {
      icon: "🔄",
      title: "Evolución Iterativa",
      description: "Mejoras continuas basadas en retroalimentación del usuario"
    },
    {
      icon: "💰",
      title: "Bajo Costo",
      description: "Implementación económica que minimiza riesgos financieros"
    }
  ]

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-3xl">🔧</span>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Modelo de Prototipos
            </h2>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
            También conocido como 'Desarrollo con Prototipación', se inicia con la definición de objetivos globales para el software, identificando requisitos conocidos y áreas que necesitan más definición.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {characteristics.map((characteristic, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/30">
                  <span className="text-2xl">{characteristic.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-100 mb-2">
                    {characteristic.title}
                  </h4>
                  <p className="text-gray-400">
                    {characteristic.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PrototypesModel
