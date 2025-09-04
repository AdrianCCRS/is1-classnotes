import React from 'react'
import { motion } from 'framer-motion'
import { Target, Factory, RotateCcw, FileText, Lightbulb, Code, TestTube, Settings } from 'lucide-react'

const Introduction = () => {
  const purposes = [
    {
      icon: "🏭",
      title: "Ingeniería Industrial",
      description: "Fomentar el significado de Ingeniería Industrial en el proceso de desarrollo Software",
      color: "blue"
    },
    {
      icon: "⚙️",
      title: "Procesos Industriales", 
      description: "Aplicar procesos industriales de desarrollo software utilizando las mejores prácticas de producción internacional",
      color: "green"
    },
    {
      icon: "🔄",
      title: "Ciclo de Vida",
      description: "Seleccionar, con justificación, el modelo de ciclo de vida apropiado para diversos productos software",
      color: "purple"
    },
    {
      icon: "📋",
      title: "Requisitos",
      description: "Conceptuar, entender y aplicar métodos de análisis y especificación de requisitos",
      color: "orange"
    }
  ]

  const courseContent = [
    {
      number: "1️⃣",
      title: "Ciclo de vida",
      topics: [
        "Modelos de ciclo de vida del proceso software",
        "El software como producto y sus métricas"
      ]
    },
    {
      number: "2️⃣",
      title: "Requisitos",
      topics: [
        "Elicitación de requisitos",
        "Técnicas de Análisis de requisitos", 
        "Uso de Prototipos para especificación",
        "Técnicas de especificación formal"
      ]
    },
    {
      number: "3️⃣",
      title: "Arquitectura Software",
      topics: [
        "Fundamentos de diseño software",
        "Tipos de arquitecturas software",
        "Patrones de arquitecturas",
        "Diseño UML"
      ]
    },
    {
      number: "4️⃣",
      title: "Diseño Detallado",
      topics: [
        "Modelo de Implementación",
        "Casos de uso de prueba",
        "Herramientas de producción",
        "Métricas de proceso"
      ]
    },
    {
      number: "5️⃣",
      title: "Pruebas",
      topics: [
        "Planificación de pruebas",
        "Principios y creación de planes",
        "Pruebas de caja negra y blanca",
        "Inspecciones y Revisiones"
      ]
    },
    {
      number: "6️⃣",
      title: "Operación y Mantenimiento",
      topics: [
        "Procesos de Operación y Mantenimiento",
        "Reingeniería Software",
        "Reutilización software"
      ]
    }
  ]

  return (
    <div className="space-y-8">
      {/* Main Introduction */}
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:border-blue-500/30">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-3xl">🎯</span>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Propósito de la Asignatura
            </h2>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
            La Ingeniería de Software es una disciplina fundamental que permite abordar el desarrollo de software de manera estructurada, eficiente y alineada con las necesidades del usuario.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {purposes.map((purpose, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/30">
                  <span className="text-2xl">{purpose.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-3 text-blue-400">
                    {purpose.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {purpose.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Course Content */}
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:border-blue-500/30">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-3xl">📚</span>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Contenido del Curso
            </h2>
          </div>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courseContent.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <span className="text-xl">{module.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-200">
                  {module.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {module.topics.map((topic, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (index * 0.1) + (idx * 0.05) }}
                    className="flex items-center text-gray-300 text-sm"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-400 mr-3 flex-shrink-0"></div>
                    {topic}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Introduction Text */}
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:border-blue-500/30">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-3xl">💡</span>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Introducción
            </h2>
          </div>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                La <span className="text-blue-400 font-semibold">Ingeniería de Software</span> es una disciplina fundamental en la formación de ingenieros de sistemas, 
                ya que permite abordar el desarrollo de software de manera estructurada, eficiente y alineada con 
                las necesidades del usuario.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                En un mundo cada vez más digital, donde el software está presente en todos los aspectos de la vida 
                cotidiana y empresarial, comprender los principios, procesos y metodologías que garantizan su calidad 
                y sostenibilidad es esencial para formar profesionales capaces de enfrentar los retos tecnológicos actuales.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-green-900/30 border border-green-700/50 hover:border-green-500 hover:bg-green-900/50 rounded-xl p-6 text-center hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300"
            >
              <Target className="w-12 h-12 mx-auto mb-4 text-green-400" />
              <h4 className="text-lg font-semibold text-green-300 mb-2">Enfoque Estructurado</h4>
              <p className="text-gray-400 text-sm">Metodologías probadas para el desarrollo sistemático de software</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-blue-900/30 border border-blue-700/50 hover:border-blue-500 hover:bg-blue-900/50 rounded-xl p-6 text-center hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
            >
              <Code className="w-12 h-12 mx-auto mb-4 text-blue-400" />
              <h4 className="text-lg font-semibold text-blue-300 mb-2">Calidad del Software</h4>
              <p className="text-gray-400 text-sm">Principios y prácticas para garantizar software robusto y mantenible</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-gray-800/60 border border-gray-600 hover:border-purple-500/50 hover:bg-gray-800/20 rounded-xl p-6 text-center hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
            >
              <TestTube className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Innovación Tecnológica</h4>
              <p className="text-gray-400 text-sm">Preparación para enfrentar los desafíos del futuro digital</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Introduction
