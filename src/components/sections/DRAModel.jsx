import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Timeline } from '../ui/Timeline'
import { Section } from '../ui/Section'
import { Grid } from '../ui/Grid'
import { Zap, Users, Repeat, Target, FileText, Hammer, Code, Smartphone } from 'lucide-react'

const DRAModel = () => {
  const characteristics = [
    {
      icon: <Repeat className="w-6 h-6" />,
      title: "Desarrollo iterativo",
      description: "Prototipos funcionales en ciclos cortos"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Interacción constante",
      description: "Participación activa del usuario en validación"
    },
    {
      icon: <Repeat className="w-6 h-6" />,
      title: "Flexibilidad",
      description: "Ajustes continuos en requisitos"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Funcionalidad principal",
      description: "Producto funcional en poco tiempo"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Menos documentación inicial",
      description: "Prioridad al software funcional"
    },
    {
      icon: <Hammer className="w-6 h-6" />,
      title: "Herramientas rápidas",
      description: "Frameworks y generadores de código"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Equipos pequeños",
      description: "Comunicación constante y colaborativa"
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Proyectos pequeños/medianos",
      description: "No recomendable para sistemas críticos"
    }
  ]

  const phases = [
    {
      phase: "Modelado de Gestión",
      icon: "📊",
      description: "Responde preguntas sobre flujo de información",
      details: [
        "¿Qué información conduce el proceso de gestión?",
        "¿Qué información se genera?",
        "¿Quién la genera?",
        "¿A dónde va la información?",
        "¿Quién la procesa?"
      ]
    },
    {
      phase: "Modelado de Datos",
      icon: "🗂️",
      description: "El flujo de información se refina como conjunto de objetos de datos necesarios",
      details: [
        "Se definen características (atributos)",
        "Se establecen relaciones entre objetos",
        "Estructura de datos optimizada"
      ]
    },
    {
      phase: "Modelado de Proceso",
      icon: "⚙️",
      description: "Los objetos de datos se transforman para lograr flujo de información necesario",
      details: [
        "Descripciones de proceso para añadir objetos",
        "Procesos para modificar datos",
        "Mecanismos para suprimir información",
        "Sistemas para recuperar objetos"
      ]
    },
    {
      phase: "Generación de Aplicaciones",
      icon: "🏗️",
      description: "Utiliza técnicas de cuarta generación",
      details: [
        "Reutilización de componentes existentes",
        "Creación de componentes reutilizables",
        "Uso de herramientas automáticas",
        "Frameworks de desarrollo rápido"
      ]
    },
    {
      phase: "Pruebas de Entrega",
      icon: "🧪",
      description: "Enfatiza reutilización para reducir tiempo de pruebas",
      details: [
        "Componentes previamente comprobados",
        "Pruebas de integración",
        "Validación funcional",
        "Testing de usabilidad"
      ]
    }
  ]

  const benefits = [
    { title: "Avances medibles", description: "Numerosas iteraciones permiten evaluar progreso" },
    { title: "Productividad temprana", description: "Roles multidisciplinares crean prototipos rápidamente" },
    { title: "Separación de componentes", description: "Elementos funcionales e independientes" },
    { title: "Retroalimentación constante", description: "Feedback valioso de usuarios continuamente" },
    { title: "Integración temprana", description: "Posible desde inicio del desarrollo" },
    { title: "Adaptabilidad", description: "Software maleable para modificaciones" }
  ]

  const advantages = [
    "Útil cuando cliente conoce objetivos generales pero no detalles",
    "Favorece adaptabilidad en usabilidad e interacción persona-computadora",
    "Ahorro de dinero comparado con construir desde cero",
    "Mayor flexibilidad y menor codificación manual",
    "Mayor involucramiento de usuarios",
    "Tiempo de desarrollo más corto",
    "Menos correcciones post-lanzamiento"
  ]

  const disadvantages = [
    "Usuario puede tener expectativas irreales por prototipos estéticos",
    "Decisiones erróneas de diseño por implementación parcial",
    "Puede ser más caro que construir tradicionalmente",
    "Progreso más difícil de medir",
    "Menor precisión científica",
    "Riesgo de revertirse a prácticas sin control"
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
            <Zap className="w-8 h-8 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Modelo DRA
            </h1>
          </motion.div>
          <h2 className="text-xl text-gray-300 mb-4">Desarrollo Rápido de Aplicaciones</h2>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Modelo de desarrollo ágil que se centra en velocidad e iteración continua, 
            priorizando entrega rápida de prototipos funcionales sobre planificación detallada y extensa.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Badge variant="primary">James Martin (finales de los 80)</Badge>
            <Badge variant="secondary">Personas, herramientas, metodología y gestión</Badge>
          </div>
        </div>

        {/* Características */}
        <Card title="✨ Características Principales">
          <Grid cols={2} gap={4}>
            {characteristics.map((char, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 hover:border-yellow-500/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="text-yellow-400 mt-1">
                    {char.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{char.title}</h4>
                    <p className="text-gray-400 text-sm">{char.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Fases */}
        <Card title="🔄 Fases del Modelo DRA">
          <Timeline
            items={phases.map(phase => ({
              title: phase.phase,
              description: phase.description,
              details: phase.details,
              icon: phase.icon
            }))}
          />
        </Card>

        {/* Equipos y Herramientas */}
        <Card title="👥 Equipos y Herramientas">
          <Grid cols={2} gap={6}>
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-blue-400" />
                <h4 className="text-lg font-semibold text-white">Equipos Híbridos</h4>
              </div>
              <p className="text-gray-400">~6 personas incluyendo desarrolladores y usuarios</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50">
              <div className="flex items-center gap-3 mb-4">
                <Hammer className="w-6 h-6 text-purple-400" />
                <h4 className="text-lg font-semibold text-white">Herramientas Especializadas</h4>
              </div>
              <p className="text-gray-400">Desarrollo visual, prototipos funcionales, múltiples lenguajes</p>
            </div>
          </Grid>
        </Card>

        {/* Beneficios */}
        <Card title="🎁 Beneficios">
          <Grid cols={3} gap={4}>
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-green-900/20 rounded-lg p-4 border border-green-700/30"
              >
                <h4 className="font-semibold text-green-400 mb-2">{benefit.title}</h4>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </Grid>
        </Card>

        {/* Ejemplo Práctico */}
        <Card title="💡 Ejemplo Práctico" variant="primary">
          <div className="bg-blue-900/20 rounded-lg p-6 border border-blue-700/30">
            <p className="text-gray-300 leading-relaxed">
              <span className="font-semibold text-blue-400">Contexto:</span> Empresa de e-commerce necesita app móvil. 
              En lugar de desarrollo completo en 6 meses, lanza prototipo básico en 2 meses con funcionalidades 
              esenciales (registro, catálogo, pagos) mientras agrega mejoras según retroalimentación.
            </p>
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

export default DRAModel
