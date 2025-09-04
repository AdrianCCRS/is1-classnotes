import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'
import { Grid } from '../ui/Grid'
import { 
  Triangle, 
  ArrowDown, 
  ArrowUp, 
  Link2,
  FileText, 
  Monitor, 
  Building, 
  Settings, 
  Code,
  TestTube,
  Layers,
  Laptop,
  CheckCircle,
  XCircle,
  Target,
  BookOpen,
  Shield,
  Zap,
  Users,
  Clock
} from 'lucide-react'

const VModel = () => {
  const developmentPhases = [
    {
      number: 1,
      icon: <FileText className="w-5 h-5" />,
      title: "Requisitos del Sistema",
      color: "bg-blue-600",
      description: "Se definen necesidades generales del sistema, alcance y limitaciones",
      details: [
        "Se documentan requisitos funcionales y no funcionales",
        "Se establecen criterios de aceptación",
        "Se identifican restricciones del proyecto"
      ]
    },
    {
      number: 2,
      icon: <Monitor className="w-5 h-5" />,
      title: "Requisitos del Software",
      color: "bg-green-600",
      description: "Se detallan requisitos específicos del software a desarrollar",
      details: [
        "Se identifican interacciones con otros sistemas",
        "Se especifican interfaces de usuario",
        "Se definen requisitos de rendimiento"
      ]
    },
    {
      number: 3,
      icon: <Building className="w-5 h-5" />,
      title: "Diseño de Arquitectura",
      color: "bg-purple-600",
      description: "Se establece estructura del sistema y componentes principales",
      details: [
        "Se eligen tecnologías a utilizar",
        "Se define la arquitectura del sistema",
        "Se identifican patrones de diseño"
      ]
    },
    {
      number: 4,
      icon: <Settings className="w-5 h-5" />,
      title: "Diseño Detallado",
      color: "bg-orange-600",
      description: "Se especifican módulos, clases, bases de datos y algoritmos",
      details: [
        "Se diseñan interfaces y estructuras de datos",
        "Se definen algoritmos específicos",
        "Se crean diagramas detallados"
      ]
    },
    {
      number: 5,
      icon: <Code className="w-5 h-5" />,
      title: "Implementación y Codificación",
      color: "bg-red-600",
      description: "Se traduce diseño en código fuente",
      details: [
        "Se realizan pruebas unitarias sobre cada módulo",
        "Se implementan funcionalidades específicas",
        "Se documenta el código desarrollado"
      ]
    }
  ]

  const testingPhases = [
    {
      number: 1,
      icon: <TestTube className="w-5 h-5" />,
      title: "Pruebas Unitarias",
      color: "bg-red-600",
      validation: "Validación del diseño detallado",
      description: "Se prueban componentes individuales del código",
      details: [
        "Se verifica que cada módulo funcione correctamente",
        "Se realizan pruebas de caja blanca",
        "Se validan algoritmos individuales"
      ]
    },
    {
      number: 2,
      icon: <Layers className="w-5 h-5" />,
      title: "Pruebas de Integración",
      color: "bg-orange-600",
      validation: "Validación del diseño de arquitectura",
      description: "Se prueban módulos combinados para verificar interacción",
      details: [
        "Se detectan errores en comunicación entre componentes",
        "Se valida la arquitectura del sistema",
        "Se verifican interfaces entre módulos"
      ]
    },
    {
      number: 3,
      icon: <Laptop className="w-5 h-5" />,
      title: "Pruebas del Sistema",
      color: "bg-purple-600",
      validation: "Validación de requisitos del software",
      description: "Se valida que software completo cumpla requisitos especificados",
      details: [
        "Se realizan pruebas de rendimiento, seguridad y compatibilidad",
        "Se verifican requisitos funcionales",
        "Se validan casos de uso completos"
      ]
    },
    {
      number: 4,
      icon: <CheckCircle className="w-5 h-5" />,
      title: "Pruebas de Aceptación",
      color: "bg-green-600",
      validation: "Validación de requisitos del sistema",
      description: "Se verifica que sistema cumple expectativas del usuario final",
      details: [
        "Se realizan pruebas en entorno real de uso",
        "Se valida la satisfacción del usuario",
        "Se verifican criterios de aceptación"
      ]
    }
  ]

  const correspondences = [
    {
      left: "Requisitos del Sistema",
      leftIcon: <FileText className="w-4 h-4" />,
      right: "Pruebas de Aceptación",
      rightIcon: <CheckCircle className="w-4 h-4" />,
      color: "border-blue-500"
    },
    {
      left: "Requisitos del Software",
      leftIcon: <Monitor className="w-4 h-4" />,
      right: "Pruebas del Sistema",
      rightIcon: <Laptop className="w-4 h-4" />,
      color: "border-green-500"
    },
    {
      left: "Diseño de Arquitectura",
      leftIcon: <Building className="w-4 h-4" />,
      right: "Pruebas de Integración",
      rightIcon: <Layers className="w-4 h-4" />,
      color: "border-purple-500"
    },
    {
      left: "Diseño Detallado",
      leftIcon: <Settings className="w-4 h-4" />,
      right: "Pruebas Unitarias",
      rightIcon: <TestTube className="w-4 h-4" />,
      color: "border-orange-500"
    }
  ]

  const benefits = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Enfoque en Calidad",
      description: "Cada fase de desarrollo tiene su correspondiente fase de validación",
      color: "text-blue-400"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Detección Temprana de Errores",
      description: "Los planes de prueba se definen desde las fases iniciales",
      color: "text-yellow-400"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Documentación Clara",
      description: "Estructura bien definida facilita la documentación del proyecto",
      color: "text-green-400"
    },
    {
      icon: <Link2 className="w-6 h-6" />,
      title: "Trazabilidad",
      description: "Fácil seguimiento desde requisitos hasta pruebas",
      color: "text-purple-400"
    }
  ]

  const useCases = {
    recommended: [
      "Proyectos con requisitos bien definidos y estables",
      "Sistemas donde la calidad es crítica",
      "Proyectos con estrictos estándares de calidad",
      "Sistemas de seguridad crítica",
      "Proyectos regulados (médicos, financieros, aeroespaciales)",
      "Equipos con experiencia en pruebas estructuradas"
    ],
    notRecommended: [
      "Proyectos con requisitos cambiantes",
      "Desarrollo ágil y rápido",
      "Proyectos pequeños con recursos limitados",
      "Innovación y prototipado",
      "Proyectos con alta incertidumbre tecnológica"
    ]
  }

  const advantages = [
    "Alto énfasis en verificación y validación",
    "Detección temprana de defectos",
    "Estructura clara y bien definida",
    "Excelente para sistemas críticos",
    "Facilita la gestión de proyectos",
    "Documentación exhaustiva",
    "Trazabilidad completa de requisitos a pruebas"
  ]

  const disadvantages = [
    "Rígido y poco flexible a cambios",
    "No hay entregas tempranas",
    "Alto costo en documentación y pruebas",
    "Puede ser excesivo para proyectos pequeños",
    "Requiere requisitos muy bien definidos desde el inicio",
    "Tiempo prolongado hasta ver resultados tangibles",
    "Dificultad para acomodar cambios en requisitos"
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
            initial={{ scale: 0.9, rotate: 5 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Triangle className="w-8 h-8 text-indigo-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Ciclo de Vida en V
            </h1>
          </motion.div>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed mb-6">
            Modelo que enfatiza verificación y validación en cada etapa del ciclo de vida. 
            Evolución del modelo en cascada con enfoque más estructurado en pruebas.
          </p>
          <Badge variant="primary">
            Cada fase de desarrollo tiene su correspondiente fase de pruebas
          </Badge>
        </div>

        {/* Estructura del Modelo en V */}
        <Card title="📐 Estructura del Modelo en V">
          <div className="text-center mb-8">
            <p className="text-gray-300 mb-6">Se divide en dos partes:</p>
            <div className="flex items-center justify-center gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-blue-900/30 rounded-lg p-6 border border-blue-700/50 flex-1 max-w-xs"
              >
                <div className="flex items-center gap-3 mb-3">
                  <ArrowDown className="w-6 h-6 text-blue-400" />
                  <h4 className="font-semibold text-blue-300">Fase de Desarrollo</h4>
                </div>
                <p className="text-gray-400 text-sm">(lado izquierdo de la "V")</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-purple-600/20 rounded-full p-4 border border-purple-500/50"
              >
                <Link2 className="w-8 h-8 text-purple-400" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-green-900/30 rounded-lg p-6 border border-green-700/50 flex-1 max-w-xs"
              >
                <div className="flex items-center gap-3 mb-3">
                  <ArrowUp className="w-6 h-6 text-green-400" />
                  <h4 className="font-semibold text-green-300">Fase de Pruebas y Validación</h4>
                </div>
                <p className="text-gray-400 text-sm">(lado derecho de la "V")</p>
              </motion.div>
            </div>
          </div>
        </Card>

        {/* Fases del Desarrollo */}
        <Card title="⬇️ Fases del Desarrollo (Lado Izquierdo)">
          <div className="space-y-6">
            {developmentPhases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${phase.color} rounded-full flex items-center justify-center text-white font-bold`}>
                    {phase.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-blue-400">
                        {phase.icon}
                      </div>
                      <h4 className="font-semibold text-white">{phase.title}</h4>
                    </div>
                    <p className="text-gray-400 mb-3">{phase.description}</p>
                    <ul className="space-y-1">
                      {phase.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-2 text-gray-300 text-sm">
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Fases de Pruebas */}
        <Card title="⬆️ Fases de Pruebas (Lado Derecho)">
          <div className="space-y-6">
            {testingPhases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 hover:border-green-500/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${phase.color} rounded-full flex items-center justify-center text-white font-bold`}>
                    {phase.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-green-400">
                        {phase.icon}
                      </div>
                      <h4 className="font-semibold text-white">{phase.title}</h4>
                    </div>
                    <div className="bg-green-900/20 rounded-lg p-3 mb-3 border border-green-700/30">
                      <p className="text-green-300 text-sm font-medium">{phase.validation}</p>
                    </div>
                    <p className="text-gray-400 mb-3">{phase.description}</p>
                    <ul className="space-y-1">
                      {phase.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-2 text-gray-300 text-sm">
                          <span className="text-green-400 mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Correspondencia entre Fases */}
        <Card title="🔗 Correspondencia entre Fases">
          <div className="space-y-4">
            {correspondences.map((correspondence, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border ${correspondence.color}/50`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="text-blue-400">
                    {correspondence.leftIcon}
                  </div>
                  <span className="text-gray-300 text-sm font-medium">{correspondence.left}</span>
                </div>
                
                <div className="px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-0.5 bg-gradient-to-r from-blue-500 to-green-500"></div>
                    <Link2 className="w-5 h-5 text-purple-400" />
                    <div className="w-4 h-0.5 bg-gradient-to-r from-green-500 to-blue-500"></div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <span className="text-gray-300 text-sm font-medium">{correspondence.right}</span>
                  <div className="text-green-400">
                    {correspondence.rightIcon}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Beneficios */}
        <Card title="🎯 Beneficios del Modelo en V">
          <Grid cols={2} gap={6}>
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={benefit.color}>
                    {benefit.icon}
                  </div>
                  <h4 className="font-semibold text-white">{benefit.title}</h4>
                </div>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Cuándo Usar */}
        <Card title="🎯 Cuándo Usar el Modelo en V">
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

export default VModel
