import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'
import { Grid } from '../ui/Grid'
import { 
  RotateCcw, 
  Target, 
  FileText, 
  Hammer, 
  Calendar, 
  AlertTriangle, 
  Shield, 
  Link, 
  Monitor, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  Eye,
  Zap
} from 'lucide-react'

const SpiralModel = () => {
  const spiralLayers = [
    {
      number: 1,
      title: "Ciclo más interno",
      description: "Viabilidad del sistema",
      color: "bg-purple-600"
    },
    {
      number: 2,
      title: "Siguiente ciclo",
      description: "Definición de requerimientos",
      color: "bg-blue-600"
    },
    {
      number: 3,
      title: "Siguiente ciclo",
      description: "Diseño del sistema",
      color: "bg-green-600"
    },
    {
      number: "...",
      title: "Y así sucesivamente",
      description: "Cada ciclo agrega más funcionalidad",
      color: "bg-orange-600"
    }
  ]

  const sectors = [
    {
      number: 1,
      icon: <Target className="w-6 h-6" />,
      title: "Determinar objetivos, alternativas y soluciones",
      color: "border-purple-500 bg-purple-900/20",
      items: [
        "Se definen objetivos específicos para esta fase",
        "Se identifican restricciones de proceso y producto",
        "Se traza plan detallado de gestión",
        "Se identifican riesgos del proyecto",
        "Se planean estrategias alternativas según riesgos"
      ]
    },
    {
      number: 2,
      icon: <Eye className="w-6 h-6" />,
      title: "Evaluar alternativas, identificar y resolver riesgos",
      color: "border-blue-500 bg-blue-900/20",
      items: [
        "Análisis detallado para cada riesgo identificado",
        "Se definen pasos para reducir dichos riesgos",
        "Ejemplo: si hay riesgo de requerimientos inapropiados, se desarrolla prototipo"
      ]
    },
    {
      number: 3,
      icon: <Hammer className="w-6 h-6" />,
      title: "Desarrollar, verificar el producto del siguiente nivel",
      color: "border-green-500 bg-green-900/20",
      items: [
        "Después de evaluación de riesgos se elige modelo para desarrollo",
        "Ejemplo: Si riesgos de interfaz dominan → prototipos evolutivos",
        "Ejemplo: Si riesgos de seguridad dominan → desarrollo basado en transformaciones formales",
        "Ejemplo: Si mayor riesgo es integración → modelo en cascada"
      ]
    },
    {
      number: 4,
      icon: <Calendar className="w-6 h-6" />,
      title: "Planificar la siguiente fase",
      color: "border-orange-500 bg-orange-900/20",
      items: [
        "El proyecto se revisa",
        "Se decide si continuar con ciclo posterior",
        "Si se continúa, se desarrollan planes para siguiente fase"
      ]
    }
  ]

  const riskExamples = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Requisitos Inadecuados",
      solution: "Desarrollo de prototipos",
      color: "text-blue-400"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Problemas de Seguridad",
      solution: "Desarrollo basado en transformaciones formales",
      color: "text-red-400"
    },
    {
      icon: <Link className="w-6 h-6" />,
      title: "Problemas de Integración",
      solution: "Modelo en cascada",
      color: "text-green-400"
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Problemas de Interfaz",
      solution: "Prototipos evolutivos",
      color: "text-purple-400"
    }
  ]

  const windowsNTSteps = [
    {
      number: 1,
      title: "Objetivos iniciales",
      description: "Seguridad mejorada, multitarea, compatibilidad con arquitecturas"
    },
    {
      number: 2,
      title: "Gestión de riesgos",
      description: "Inestabilidad del sistema, compatibilidad con procesadores, aceptación comercial vs UNIX"
    },
    {
      number: 3,
      title: "Prototipos e iteraciones",
      description: "Subsistemas (kernel, gestión memoria, controladores)"
    },
    {
      number: 4,
      title: "Validación",
      description: "Versiones beta a usuarios corporativos y desarrolladores"
    },
    {
      number: 5,
      title: "Resultado",
      description: "Windows NT 3.1 (1993), base de familia Windows moderna"
    }
  ]

  const androidRisks = [
    "Traducción ARM a x86 ineficiente",
    "Integración Android-Windows inestable",
    "Falta de Google Play Services",
    "Nuevos vectores de seguridad"
  ]

  const androidIterations = [
    "Prototipo interno: App consola básica en entorno aislado",
    "Prototipo para socios: Integración con Store, feedback de desarrolladores",
    "Programa Insider Beta: Prueba masiva con millones de usuarios",
    "Iteración continua: Actualizaciones mensuales basadas en uso real"
  ]

  const advantages = [
    "Permite alto control de actividades en cada ciclo",
    "Administración y control de riesgos explícito para cada etapa",
    "Flexible y adaptable a diferentes tipos de proyectos",
    "Reduce riesgos significativos desde etapas tempranas",
    "Permite elegir el mejor modelo de desarrollo en cada fase",
    "Ideal para proyectos grandes y complejos"
  ]

  const disadvantages = [
    "Requiere considerable habilidad para evaluar riesgos",
    "Si riesgo importante no se considera, puede traer consecuencias graves",
    "Puede ser costoso debido a análisis extensivo de riesgos",
    "Requiere experiencia significativa en gestión de proyectos",
    "No adecuado para proyectos pequeños",
    "Puede ser demasiado complejo para algunos equipos"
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
            initial={{ scale: 0.9, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <RotateCcw className="w-8 h-8 text-purple-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Modelo en Espiral
            </h1>
          </motion.div>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed mb-6">
            Mirada diferente al proceso software. Más que representar el proceso como secuencia de actividades, 
            se representa como espiral. Cada ciclo representa una fase del proceso del software.
          </p>
          <Badge variant="primary">
            La diferencia principal: consideración explícita del riesgo
          </Badge>
        </div>

        {/* Estructura de la Espiral */}
        <Card title="🌀 Estructura de la Espiral">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {spiralLayers.map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all">
                  <div className={`w-12 h-12 ${layer.color} rounded-full flex items-center justify-center text-white font-bold text-lg mb-4 mx-auto`}>
                    {layer.number}
                  </div>
                  <h4 className="font-semibold text-white text-center mb-2 break-words">{layer.title}</h4>
                  <p className="text-gray-400 text-sm text-center break-words">{layer.description}</p>
                </div>
                {index < spiralLayers.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="hidden xl:block absolute top-1/2 -right-3 z-10"
                  >
                    <ArrowRight className="w-6 h-6 text-purple-400" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Los 4 Sectores */}
        <Card title="🎯 Los 4 Sectores de cada Ciclo">
          <Grid cols={2} gap={6}>
            {sectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-lg p-6 border ${sector.color} transition-all hover:scale-105`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    {sector.number}
                  </div>
                  <div className="text-white">
                    {sector.icon}
                  </div>
                </div>
                <h4 className="font-semibold text-white mb-4 text-sm break-words">{sector.title}</h4>
                <ul className="space-y-2">
                  {sector.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-gray-300 text-xs">
                      <span className="text-white mt-1">•</span>
                      <span className="break-words">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Gestión de Riesgos */}
        <Card title="⚠️ Gestión de Riesgos" variant="danger">
          <h4 className="text-lg font-semibold text-white mb-6">🔍 Ejemplos de Riesgos Comunes:</h4>
          <Grid cols={2} gap={4}>
            {riskExamples.map((risk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 hover:border-red-500/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={risk.color}>
                    {risk.icon}
                  </div>
                  <div>
                    <h5 className="font-semibold text-white mb-1 text-sm">{risk.title}</h5>
                    <p className="text-gray-400 text-xs">
                      <span className="font-medium">Solución:</span> {risk.solution}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Ejemplos Prácticos */}
        <Card title="💡 Ejemplos Prácticos">
          <div className="space-y-8">
            {/* Windows NT Example */}
            <div className="bg-blue-900/20 rounded-lg p-6 border border-blue-700/30">
              <div className="flex items-center gap-3 mb-4">
                <Monitor className="w-6 h-6 text-blue-400" />
                <h4 className="text-xl font-semibold text-blue-300">Windows NT</h4>
              </div>
              <p className="text-gray-300 mb-6">
                <span className="font-semibold text-blue-400">Contexto:</span> Microsoft necesitaba sistema operativo empresarial más robusto que MS-DOS.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {windowsNTSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/30"
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm mb-3">
                      {step.number}
                    </div>
                    <h5 className="font-semibold text-white mb-2 text-sm">{step.title}</h5>
                    <p className="text-gray-400 text-xs break-words">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Windows Subsystem for Android Example */}
            <div className="bg-green-900/20 rounded-lg p-6 border border-green-700/30">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-green-400" />
                <h4 className="text-xl font-semibold text-green-300">Windows Subsystem for Android</h4>
              </div>
              <p className="text-gray-300 mb-6">
                <span className="font-semibold text-green-400">Contexto:</span> Microsoft necesitaba ejecutar apps Android en Windows 11.
              </p>
              
              <Grid cols={2} gap={6}>
                <div>
                  <h5 className="font-semibold text-red-300 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Riesgos identificados:
                  </h5>
                  <ul className="space-y-2">
                    {androidRisks.map((risk, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                        <span className="text-red-400 mt-1">•</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-semibold text-green-300 mb-3 flex items-center gap-2">
                    <RotateCcw className="w-5 h-5" />
                    Iteraciones:
                  </h5>
                  <ol className="space-y-2">
                    {androidIterations.map((iteration, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-300 text-sm">
                        <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                          {index + 1}
                        </span>
                        <span>{iteration}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Grid>
              
              <div className="mt-6 p-4 bg-green-800/30 rounded-lg border border-green-600/30">
                <p className="text-green-200 text-sm">
                  <span className="font-semibold">Resultado:</span> Lanzamiento estable febrero 2022, mejoras continuas 2023.
                </p>
              </div>
            </div>
          </div>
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

export default SpiralModel
