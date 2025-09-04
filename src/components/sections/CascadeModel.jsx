import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'

const CascadeModel = () => {
  const phases = [
    {
      id: 1,
      title: "Preanálisis",
      description: "Especificación de la necesidad del cliente. Premisa: 'EL CLIENTE NUNCA SABE LO QUE QUIERE'",
      additionalInfo: "Se estudia la viabilidad considerando: TIEMPO y DINERO"
    },
    {
      id: 2,
      title: "Ingeniería y Análisis del Sistema",
      description: "El software es parte de un sistema mayor. Se establecen requisitos de todos los elementos y se asigna un subconjunto al software."
    },
    {
      id: 3,
      title: "Análisis de Requisitos del Software",
      description: "Recopilación centrada en el software. El ingeniero debe comprender ámbito, función, rendimiento e interfaces requeridas."
    },
    {
      id: 4,
      title: "Diseño",
      description: "Se enfoca en cuatro atributos principales:",
      list: [
        "Estructura de los datos",
        "Arquitectura del software",
        "Detalle procedimental",
        "Caracterización de la interfaz"
      ],
      additionalInfo: "Tipos: Diseño de Alto Nivel y Diseño Detallado"
    },
    {
      id: 5,
      title: "Codificación/Desarrollo",
      description: "El diseño se traduce en forma legible para la máquina. Si el diseño es detallado, la codificación puede realizarse mecánicamente."
    },
    {
      id: 6,
      title: "Pruebas",
      description: "Se centra en lógica interna y funciones externas.",
      list: [
        "Pruebas de unidad",
        "Pruebas de integración",
        "Prueba de sistema",
        "Prueba de aceptación"
      ]
    },
    {
      id: 7,
      title: "Mantenimiento",
      description: "Aplicación de cada una de las fases precedentes al software existente en lugar de desarrollar uno nuevo."
    }
  ]

  const advantages = [
    "Estructura clara y fácil de entender para equipos nuevos en desarrollo",
    "Documentación exhaustiva que facilita el mantenimiento futuro",
    "Control de calidad riguroso en cada etapa del desarrollo",
    "Planificación detallada que permite estimaciones de tiempo y costo precisas",
    "Ideal para proyectos con requisitos bien definidos y estables"
  ]

  const disadvantages = [
    "Inflexibilidad ante cambios en los requisitos durante el desarrollo",
    "El cliente no ve resultados hasta muy tarde en el ciclo de desarrollo",
    "Dificulta la detección temprana de errores de diseño o requisitos",
    "No es adecuado para proyectos complejos o con alta incertidumbre",
    "Puede resultar en productos que no satisfacen las necesidades reales del usuario"
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-3xl">🌊</span>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Modelo Cascada
            </h2>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
            También conocido como el paradigma del ciclo de vida clásico, sugiere un enfoque sistemático y secuencial 
            para el desarrollo de software que comienza en el nivel de sistema y progresa a través del análisis, 
            diseño, codificación, pruebas y mantenimiento.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4"></div>
        </div>
      </div>

      {/* Phases Timeline */}
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-3xl">🔄</span>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Fases del Proceso
            </h3>
          </div>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
          <div className="space-y-6">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-start space-x-4"
              >
                <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 bg-gray-800 border-gray-600 hover:border-blue-500 font-bold text-sm transition-all duration-300">
                  {phase.id}
                </div>
                
                <div className="flex-1 min-w-0 pb-8">
                  <div className="bg-gray-800/60 backdrop-blur-sm rounded-lg border border-gray-700 p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                    <h4 className="text-lg font-semibold text-gray-100 mb-3">{phase.title}</h4>
                    <p className="text-gray-400 mb-4">{phase.description}</p>
                    
                    {phase.list && (
                      <ul className="space-y-1 mb-4">
                        {phase.list.map((item, idx) => (
                          <li key={idx} className="flex items-center text-gray-300 text-sm">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    {phase.additionalInfo && (
                      <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-3 mt-3">
                        <p className="text-blue-300 text-sm font-medium">{phase.additionalInfo}</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Pros and Cons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-green-900/30 border border-green-700/50 hover:border-green-500 hover:bg-green-900/50 rounded-xl p-6 transition-all duration-300">
          <div className="mb-4">
            <h4 className="text-xl font-semibold flex items-center text-green-300">
              <CheckCircle className="w-6 h-6 mr-3" />
              Ventajas
            </h4>
          </div>
          <ul className="space-y-3">
            {advantages.map((advantage, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start text-gray-200"
              >
                <CheckCircle className="w-5 h-5 mr-3 text-green-400 mt-0.5 flex-shrink-0" />
                <span>{advantage}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="bg-red-900/30 border border-red-700/50 hover:border-red-500 hover:bg-red-900/50 rounded-xl p-6 transition-all duration-300">
          <div className="mb-4">
            <h4 className="text-xl font-semibold flex items-center text-red-300">
              <XCircle className="w-6 h-6 mr-3" />
              Desventajas
            </h4>
          </div>
          <ul className="space-y-3">
            {disadvantages.map((disadvantage, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start text-gray-200"
              >
                <XCircle className="w-5 h-5 mr-3 text-red-400 mt-0.5 flex-shrink-0" />
                <span>{disadvantage}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default CascadeModel
