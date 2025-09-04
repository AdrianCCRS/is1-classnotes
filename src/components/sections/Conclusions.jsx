import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'
import { Grid } from '../ui/Grid'
import { 
  Lightbulb,
  Target,
  BarChart3,
  Users,
  Clock,
  AlertTriangle,
  FileText,
  Scale,
  Brain,
  TrendingUp,
  CheckCircle2,
  Award,
  BookOpen,
  Zap,
  Shield,
  Cpu,
  Settings,
  Eye,
  ArrowRight
} from 'lucide-react'

const Conclusions = () => {
  const modelComparisons = [
    {
      name: "Modelo en Cascada",
      icon: "🌊",
      color: "border-blue-500 bg-blue-900/20",
      iconColor: "text-blue-400",
      whenToUse: [
        "Requisitos claros y estables",
        "Tecnología conocida",
        "Proyecto pequeño/mediano",
        "Equipo con poca experiencia"
      ]
    },
    {
      name: "Modelo de Prototipos",
      icon: "🔧",
      color: "border-green-500 bg-green-900/20",
      iconColor: "text-green-400",
      whenToUse: [
        "Requisitos inciertos",
        "Interfaz de usuario compleja",
        "Nuevas tecnologías",
        "Retroalimentación del usuario es crítica"
      ]
    },
    {
      name: "Modelo DRA",
      icon: "⚡",
      color: "border-yellow-500 bg-yellow-900/20",
      iconColor: "text-yellow-400",
      whenToUse: [
        "Tiempo es factor crítico",
        "Equipo experimentado disponible",
        "Proyecto pequeño/mediano",
        "Componentes reutilizables existen"
      ]
    },
    {
      name: "Modelo Evolutivo",
      icon: "🔄",
      color: "border-green-500 bg-green-900/20",
      iconColor: "text-green-400",
      whenToUse: [
        "Requisitos cambian frecuentemente",
        "Entrega temprana es importante",
        "Sistema complejo",
        "Experiencia previa limitada"
      ]
    },
    {
      name: "Modelo en Espiral",
      icon: "🌀",
      color: "border-purple-500 bg-purple-900/20",
      iconColor: "text-purple-400",
      whenToUse: [
        "Proyecto de alto riesgo",
        "Sistema grande y complejo",
        "Requisitos pueden cambiar",
        "Recursos amplios disponibles"
      ]
    },
    {
      name: "Modelo en V",
      icon: "📐",
      color: "border-indigo-500 bg-indigo-900/20",
      iconColor: "text-indigo-400",
      whenToUse: [
        "Calidad es crítica",
        "Requisitos bien definidos",
        "Sistemas de seguridad",
        "Estándares estrictos requeridos"
      ]
    }
  ]

  const criteriaData = [
    {
      criterion: "Flexibilidad",
      icon: <Settings className="w-4 h-4" />,
      values: {
        "Cascada": { rating: "🔴", text: "Baja" },
        "Prototipos": { rating: "🟡", text: "Media" },
        "DRA": { rating: "🟢", text: "Alta" },
        "Evolutivo": { rating: "🟢", text: "Alta" },
        "Espiral": { rating: "🟢", text: "Alta" },
        "V": { rating: "🔴", text: "Baja" }
      }
    },
    {
      criterion: "Velocidad de entrega",
      icon: <Zap className="w-4 h-4" />,
      values: {
        "Cascada": { rating: "🔴", text: "Lenta" },
        "Prototipos": { rating: "🟡", text: "Media" },
        "DRA": { rating: "🟢", text: "Rápida" },
        "Evolutivo": { rating: "🟢", text: "Rápida" },
        "Espiral": { rating: "🟡", text: "Media" },
        "V": { rating: "🔴", text: "Lenta" }
      }
    },
    {
      criterion: "Gestión de riesgos",
      icon: <Shield className="w-4 h-4" />,
      values: {
        "Cascada": { rating: "🔴", text: "Baja" },
        "Prototipos": { rating: "🟡", text: "Media" },
        "DRA": { rating: "🟡", text: "Media" },
        "Evolutivo": { rating: "🟡", text: "Media" },
        "Espiral": { rating: "🟢", text: "Excelente" },
        "V": { rating: "🟡", text: "Media" }
      }
    },
    {
      criterion: "Calidad del producto",
      icon: <Award className="w-4 h-4" />,
      values: {
        "Cascada": { rating: "🟡", text: "Media" },
        "Prototipos": { rating: "🟡", text: "Media" },
        "DRA": { rating: "🟡", text: "Media" },
        "Evolutivo": { rating: "🟡", text: "Media" },
        "Espiral": { rating: "🟢", text: "Alta" },
        "V": { rating: "🟢", text: "Excelente" }
      }
    },
    {
      criterion: "Costo",
      icon: <BarChart3 className="w-4 h-4" />,
      values: {
        "Cascada": { rating: "🟢", text: "Bajo" },
        "Prototipos": { rating: "🟡", text: "Medio" },
        "DRA": { rating: "🟡", text: "Medio" },
        "Evolutivo": { rating: "🟡", text: "Medio" },
        "Espiral": { rating: "🔴", text: "Alto" },
        "V": { rating: "🔴", text: "Alto" }
      }
    },
    {
      criterion: "Complejidad",
      icon: <Cpu className="w-4 h-4" />,
      values: {
        "Cascada": { rating: "🟢", text: "Baja" },
        "Prototipos": { rating: "🟡", text: "Media" },
        "DRA": { rating: "🟡", text: "Media" },
        "Evolutivo": { rating: "🟡", text: "Media" },
        "Espiral": { rating: "🔴", text: "Alta" },
        "V": { rating: "🟡", text: "Media" }
      }
    }
  ]

  const considerations = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Naturaleza del Proyecto",
      description: "El tipo de proyecto (web, móvil, embebido, crítico) influye significativamente en la elección del modelo más apropiado.",
      color: "text-blue-400",
      examples: ["Aplicaciones web", "Apps móviles", "Sistemas embebidos", "Software crítico"]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Experiencia del Equipo",
      description: "La experiencia y habilidades del equipo de desarrollo determinan qué modelos pueden ser implementados efectivamente.",
      color: "text-green-400",
      examples: ["Equipo senior", "Desarrolladores junior", "Especialistas", "Equipos mixtos"]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Restricciones de Tiempo y Presupuesto",
      description: "Los recursos disponibles (tiempo, dinero, personal) limitan las opciones y pueden favorecer modelos más ágiles o tradicionales.",
      color: "text-yellow-400",
      examples: ["Presupuesto limitado", "Tiempo crítico", "Recursos abundantes", "Restricciones estrictas"]
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Nivel de Riesgo Aceptable",
      description: "Proyectos críticos requieren modelos con mayor control de riesgos, mientras que proyectos experimentales pueden tolerar más incertidumbre.",
      color: "text-red-400",
      examples: ["Riesgo bajo", "Riesgo medio", "Alto riesgo", "Crítico"]
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Estabilidad de Requisitos",
      description: "Requisitos estables favorecen modelos secuenciales, mientras que requisitos cambiantes requieren modelos iterativos.",
      color: "text-purple-400",
      examples: ["Requisitos fijos", "Cambios menores", "Cambios frecuentes", "Alta incertidumbre"]
    },
    {
      icon: <Scale className="w-6 h-6" />,
      title: "Calidad vs Velocidad",
      description: "El balance entre entregar rápido y mantener alta calidad determina si priorizar modelos ágiles o rigurosos.",
      color: "text-indigo-400",
      examples: ["Calidad crítica", "Entrega rápida", "Balance", "Prototipado"]
    }
  ]

  const keyLearnings = [
    {
      number: "1️⃣",
      title: "No existe un modelo perfecto",
      description: "Cada modelo tiene ventajas y desventajas. La clave está en seleccionar el más adecuado para cada contexto específico.",
      icon: <Target className="w-5 h-5" />
    },
    {
      number: "2️⃣",
      title: "La adaptación es fundamental",
      description: "Los modelos pueden y deben adaptarse a las necesidades específicas del proyecto, no son recetas rígidas.",
      icon: <Settings className="w-5 h-5" />
    },
    {
      number: "3️⃣",
      title: "La experiencia del equipo importa",
      description: "Un equipo experimentado puede hacer funcionar modelos más complejos, mientras que equipos novatos se benefician de modelos más simples.",
      icon: <Users className="w-5 h-5" />
    },
    {
      number: "4️⃣",
      title: "Los híbridos son comunes",
      description: "En la práctica, muchos proyectos combinan elementos de diferentes modelos para crear un enfoque híbrido.",
      icon: <Brain className="w-5 h-5" />
    },
    {
      number: "5️⃣",
      title: "La evolución continúa",
      description: "Los modelos de desarrollo siguen evolucionando con nuevas tecnologías y metodologías (DevOps, Continuous Delivery, etc.).",
      icon: <TrendingUp className="w-5 h-5" />
    }
  ]

  const finalReflections = [
    {
      action: "Identificar",
      description: "qué modelo usa un sistema software existente",
      icon: <Eye className="w-5 h-5" />
    },
    {
      action: "Determinar",
      description: "el modelo más apropiado para diferentes contextos de desarrollo",
      icon: <Target className="w-5 h-5" />
    },
    {
      action: "Justificar",
      description: "la selección del modelo con argumentos técnicos sólidos",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      action: "Adaptar",
      description: "los modelos a las necesidades específicas del proyecto",
      icon: <Settings className="w-5 h-5" />
    },
    {
      action: "Evaluar",
      description: "los resultados y ajustar el enfoque según sea necesario",
      icon: <BarChart3 className="w-5 h-5" />
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <Section>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Lightbulb className="w-8 h-8 text-amber-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Conclusiones y Comparativas
            </h1>
          </motion.div>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Síntesis comparativa de todos los modelos de desarrollo estudiados y guías para la selección 
            del modelo más apropiado según el contexto del proyecto.
          </p>
        </motion.div>

        {/* Factores para Selección */}
        <motion.div variants={itemVariants}>
          <Card title="🎯 Factores para Selección de Modelo">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <Grid cols={2} gap={6}>
                {modelComparisons.map((model, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`rounded-lg p-6 border ${model.color} transition-all`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{model.icon}</span>
                      <h4 className="font-semibold text-white">{model.name}</h4>
                    </div>
                    <div className="mb-3">
                      <h5 className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Usar cuando:
                      </h5>
                      <ul className="space-y-1">
                        {model.whenToUse.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2 text-gray-400 text-xs">
                            <span className={`${model.iconColor} mt-1`}>•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </Grid>
            </motion.div>
          </Card>
        </motion.div>

          {/* Matriz de Decisión */}
        <motion.div variants={itemVariants}>
          <Card title="📊 Matriz de Decisión">
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                {/* Header */}
                <div className="grid grid-cols-7 gap-2 mb-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="font-semibold text-white text-sm">Criterio</div>
                  <div className="font-semibold text-blue-300 text-xs text-center">🌊 Cascada</div>
                  <div className="font-semibold text-green-300 text-xs text-center">🔧 Prototipos</div>
                  <div className="font-semibold text-yellow-300 text-xs text-center">⚡ DRA</div>
                  <div className="font-semibold text-green-300 text-xs text-center">🔄 Evolutivo</div>
                  <div className="font-semibold text-purple-300 text-xs text-center">🌀 Espiral</div>
                  <div className="font-semibold text-indigo-300 text-xs text-center">📐 V</div>
                </div>
                
                {/* Rows */}
                <motion.div 
                  className="space-y-2"
                  initial="hidden"
                  animate="visible"
                  variants={containerVariants}
                >
                  {criteriaData.map((row, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="grid grid-cols-7 gap-2 p-3 bg-gray-800/30 rounded-lg border border-gray-700/30 hover:border-gray-600/50 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-gray-300 text-sm font-medium">
                        <span className="text-gray-400">{row.icon}</span>
                        <span className="truncate">{row.criterion}</span>
                      </div>
                      {Object.values(row.values).map((value, valueIndex) => (
                        <div key={valueIndex} className="text-center text-xs">
                          <span className="mr-1">{value.rating}</span>
                          <span className="text-gray-400 block">{value.text}</span>
                        </div>
                      ))}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Consideraciones Finales */}
        <motion.div variants={itemVariants}>
          <Card title="🤔 Consideraciones Finales">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <Grid cols={2} gap={6}>
                {considerations.map((consideration, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 hover:border-gray-600/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={consideration.color}>
                        {consideration.icon}
                      </div>
                      <h4 className="font-semibold text-white">{consideration.title}</h4>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {consideration.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {consideration.examples.map((example, exampleIndex) => (
                        <Badge key={exampleIndex} variant="outline">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </Grid>
            </motion.div>
          </Card>
        </motion.div>

        {/* Aprendizajes Clave */}
        <motion.div variants={itemVariants}>
          <Card title="🎓 Aprendizajes Clave">
            <motion.div
              className="space-y-6"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {keyLearnings.map((learning, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-4 p-6 bg-gray-800/30 rounded-lg border border-gray-700/30 hover:border-blue-500/30 transition-colors"
                >
                  <div className="text-3xl">{learning.number}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-blue-400">
                        {learning.icon}
                      </div>
                      <h4 className="font-semibold text-white">{learning.title}</h4>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{learning.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </motion.div>

        {/* Reflexión Final */}
        <motion.div variants={itemVariants}>
          <Card title="🎯 Reflexión Final" variant="primary">
            <div className="bg-blue-900/20 rounded-lg p-6 border border-blue-700/30 mb-6">
              <p className="text-blue-200 leading-relaxed">
                El estudiante debe aplicar estos conocimientos a un proyecto de libre elección, 
                alcanzando nivel de conocimiento que permita:
              </p>
            </div>
            
            <motion.div 
              className="space-y-4"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {finalReflections.map((reflection, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-lg border border-gray-700/30"
                >
                  <div className="text-blue-400">
                    {reflection.icon}
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    <span className="font-semibold text-blue-300">{reflection.action}</span>
                    <span className="text-gray-400">{reflection.description}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-500" />
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="mt-8 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg border border-blue-700/30"
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-400" />
                <h4 className="font-semibold text-white">Objetivo Completado</h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Has completado el estudio de los principales modelos de desarrollo de software. 
                Ahora tienes las herramientas conceptuales para seleccionar y aplicar el modelo 
                más apropiado en diferentes contextos de desarrollo profesional.
              </p>
            </motion.div>
          </Card>
        </motion.div>
      </motion.div>
    </Section>
  )
}

export default Conclusions
