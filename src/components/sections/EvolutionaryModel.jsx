import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'
import { Grid } from '../ui/Grid'
import { RefreshCw, Search, Trash2, Wrench, Link, AlertTriangle, Eye, Building, Target, CheckCircle, XCircle, ArrowRight } from 'lucide-react'

const EvolutionaryModel = () => {
  const developmentTypes = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Desarrollo Exploratorio",
      description: "Enfocado en explorar y entender completamente los requisitos mientras se desarrolla.",
      color: "text-blue-400"
    },
    {
      icon: <Trash2 className="w-6 h-6" />,
      title: "Prototipos Desechables",
      description: "Objetivo: comprender requerimientos del cliente y desarrollar definición mejorada de requisitos. El prototipo se centra en experimentar con requerimientos no comprendidos totalmente.",
      color: "text-orange-400"
    }
  ]

  const characteristics = [
    {
      icon: <Wrench className="w-6 h-6" />,
      description: "El modelo incremental es útil cuando el personal necesario para implementación completa no está disponible"
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      description: "Versión inicial se expone y refina según comentarios"
    },
    {
      icon: <Link className="w-6 h-6" />,
      description: "Las fases se entrelazan en lugar de separarse"
    }
  ]

  const problems = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Proceso no visible",
      problem: "Administradores necesitan entregas regulares para medir progreso",
      consequence: "Si sistemas se desarrollan rápidamente, no es rentable producir documentos que reflejen cada versión"
    },
    {
      icon: <Building className="w-6 h-6" />,
      title: "Sistemas con estructura deficiente",
      problem: "Cambios continuos tienden a corromper estructura del software",
      consequence: "Incorporar cambios se vuelve más difícil y costoso",
      recommendation: "Solo recomendado para sistemas pequeños y medianos"
    }
  ]

  const processSteps = [
    {
      number: 1,
      icon: "🚀",
      title: "Versión Inicial",
      description: "Desarrollo de la primera versión funcional"
    },
    {
      number: 2,
      icon: "💬",
      title: "Retroalimentación",
      description: "Comentarios y nuevos requerimientos del usuario"
    },
    {
      number: 3,
      icon: "🔧",
      title: "Refinamiento",
      description: "Modificación y mejora de la versión"
    },
    {
      number: 4,
      icon: "🔄",
      title: "Iteración",
      description: "Repetición del proceso hasta satisfacer necesidades"
    }
  ]

  const useCases = {
    recommended: [
      "Sistemas pequeños y medianos",
      "Proyectos con requisitos cambiantes",
      "Cuando la retroalimentación del usuario es crítica",
      "Entornos de desarrollo ágil",
      "Proyectos de investigación y desarrollo"
    ],
    notRecommended: [
      "Sistemas de tiempo real",
      "Sistemas de alto nivel de seguridad",
      "Procesamiento distribuido complejo",
      "Proyectos con alto índice de riesgos",
      "Sistemas críticos para la seguridad"
    ]
  }

  const advantages = [
    "Reduce tiempo de desarrollo inicial (implementa funcionalidad parcial)",
    "Proporciona ventajas del modelo en cascada realimentado",
    "Disminuye riesgos por retroalimentación sobre avances",
    "Más sencillo acomodar cambios al acotar tamaño de incrementos",
    "Permite adaptación continua a cambios de requisitos",
    "Entrega temprana de funcionalidad"
  ]

  const disadvantages = [
    "No recomendable para sistemas de tiempo real, alto nivel de seguridad, procesamiento distribuido, alto índice de riesgos",
    "Requiere mucha planificación administrativa y técnica",
    "Requiere metas claras para conocer estado del proyecto",
    "Puede llevar a degradación de la arquitectura del sistema",
    "Dificultad para medir progreso real",
    "Riesgo de nunca terminar el desarrollo"
  ]

  return (
    <Section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <RefreshCw className="w-8 h-8 text-green-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              Modelo Evolutivo
            </h1>
          </motion.div>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            El desarrollo evolutivo consta del desarrollo de una versión inicial que se refina según comentarios 
            o nuevos requerimientos del cliente/usuario final. Las fases de especificación, desarrollo y validación 
            se entrelazan en vez de separarse.
          </p>
        </div>

        {/* Tipos de Desarrollo */}
        <Card title="📊 Tipos de Desarrollo Evolutivo">
          <Grid cols={2} gap={6}>
            {developmentTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className={type.color}>
                    {type.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-white">{type.title}</h4>
                </div>
                <p className="text-gray-400 text-sm">{type.description}</p>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Características */}
        <Card title="✨ Características">
          <div className="space-y-4">
            {characteristics.map((char, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-gray-800/30 rounded-lg border border-gray-700/30"
              >
                <div className="text-green-400 mt-1">
                  {char.icon}
                </div>
                <p className="text-gray-300 text-sm">{char.description}</p>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Problemas del Enfoque */}
        <Card title="⚠️ Problemas del Enfoque Evolutivo" variant="danger">
          <Grid cols={1} gap={6}>
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-red-900/20 rounded-lg p-6 border border-red-700/30"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-red-400">
                    {problem.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-red-300">{problem.title}</h4>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-red-400">Problema:</span>
                    <span className="text-gray-300 ml-2">{problem.problem}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-red-400">Consecuencia:</span>
                    <span className="text-gray-300 ml-2">{problem.consequence}</span>
                  </div>
                  {problem.recommendation && (
                    <div>
                      <span className="font-semibold text-yellow-400">Recomendación:</span>
                      <span className="text-gray-300 ml-2">{problem.recommendation}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Proceso de Evolución */}
        <Card title="🔄 Proceso de Evolución">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {processSteps.map((step, index) => (
              <React.Fragment key={step.number}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex flex-col items-center text-center bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 flex-1 min-w-[200px]"
                >
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-3">
                    {step.number}
                  </div>
                  <div className="text-2xl mb-2">{step.icon}</div>
                  <h4 className="font-semibold text-white mb-2">{step.title}</h4>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </motion.div>
                {index < processSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.1 }}
                    className="hidden lg:block"
                  >
                    <ArrowRight className="w-6 h-6 text-green-400" />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        </Card>

        {/* Cuándo Usar */}
        <Card title="🎯 Cuándo Usar el Modelo Evolutivo">
          <Grid cols={2} gap={6}>
            <div className="bg-green-900/20 rounded-lg p-6 border border-green-700/30">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <h4 className="text-lg font-semibold text-green-300">Recomendado para:</h4>
              </div>
              <ul className="space-y-2">
                {useCases.recommended.map((useCase, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-gray-300 text-sm"
                  >
                    <span className="text-green-400 mt-1">•</span>
                    <span>{useCase}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="bg-red-900/20 rounded-lg p-6 border border-red-700/30">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-6 h-6 text-red-400" />
                <h4 className="text-lg font-semibold text-red-300">No recomendado para:</h4>
              </div>
              <ul className="space-y-2">
                {useCases.notRecommended.map((useCase, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-gray-300 text-sm"
                  >
                    <span className="text-red-400 mt-1">•</span>
                    <span>{useCase}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Grid>
        </Card>

        {/* Ventajas y Desventajas */}
        <Grid cols={2} gap={6}>
          <Card title="✅ Ventajas" variant="success">
            <ul className="space-y-3">
              {advantages.map((advantage, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 text-gray-300"
                >
                  <span className="text-green-400 mt-1">•</span>
                  <span className="text-sm">{advantage}</span>
                </motion.li>
              ))}
            </ul>
          </Card>

          <Card title="❌ Desventajas" variant="danger">
            <ul className="space-y-3">
              {disadvantages.map((disadvantage, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 text-gray-300"
                >
                  <span className="text-red-400 mt-1">•</span>
                  <span className="text-sm">{disadvantage}</span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </Grid>
      </motion.div>
    </Section>
  )
}

export default EvolutionaryModel
