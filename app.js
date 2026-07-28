const CONFIG = {
  formUrl: "https://forms.gle/geouvLo2V1Ctjkiz6"
};

const SECTOR_FILTERS = [
  { value: "all", label: "Todos los sectores", sector: null },
  { value: "tecnologia", label: "Tecnología", sector: "Tecnología y sistemas" },
  { value: "salud", label: "Salud", sector: "Salud" },
  { value: "economia", label: "Economía y finanzas", sector: "Economía y finanzas" },
  { value: "alimentos", label: "Industria de alimentos", sector: "Industria de alimentos" },
  { value: "manufactura", label: "Manufactura", sector: "Manufactura" },
  { value: "logistica", label: "Logística", sector: "Logística y cadena de suministro" },
  { value: "educacion", label: "Educación", sector: "Educación" },
  { value: "construccion", label: "Construcción", sector: "Construcción e infraestructura" },
  { value: "ambiental", label: "Gestión ambiental", sector: "Gestión ambiental" },
  { value: "talento", label: "Talento humano", sector: "Talento humano" },
  { value: "cliente", label: "Servicio al cliente", sector: "Servicio al cliente" },
  { value: "proyectos", label: "Gestión de proyectos", sector: "Administración y gestión de proyectos" }
];

const challenges = [
  // —— Tecnología y sistemas ——
  {
    sector: "Tecnología y sistemas",
    title: "Clasificación de tickets de soporte",
    level: "Básico",
    situation: "Un área de soporte recibe tickets ficticios con descripciones inconsistentes. Necesitan organizar categorías, severidad y tiempos de atención sin acceder a cuentas reales de usuarios.",
    objective: "Proponer una estructura para clasificar tickets y señalar qué campos faltan para priorizar de forma consistente.",
    availableData: [
      "48 tickets ficticios de una semana",
      "Cinco categorías preliminares usadas por el equipo",
      "Tiempo promedio de primera respuesta de 6 horas",
      "Tres tickets marcados como críticos por el solicitante"
    ],
    sensitiveInformation: [
      "Credenciales de acceso",
      "Direcciones IP reales",
      "Nombres de usuarios reales",
      "Registros detallados de sistemas productivos",
      "Datos de clientes o contratos"
    ],
    conditions: [
      "Usar únicamente tickets ficticios o anonimizados",
      "No inventar causas técnicas ni soluciones definitivas",
      "Diferenciar hechos, supuestos y recomendaciones",
      "Indicar qué información falta antes de priorizar"
    ],
    validator: "Coordinador de soporte y líder técnico del servicio",
    product: "Tabla de clasificación con criterios y preguntas de validación",
    centralRisk: "Inventar diagnósticos técnicos o priorizar sin criterios autorizados"
  },
  {
    sector: "Tecnología y sistemas",
    title: "Inventario de activos digitales",
    level: "Intermedio",
    situation: "Una dependencia quiere organizar un inventario ficticio de equipos, licencias y responsables. Hay nombres inconsistentes y campos incompletos.",
    objective: "Diseñar una estructura de inventario y reglas de completitud sin asumir políticas corporativas no confirmadas.",
    availableData: [
      "Lista ficticia de 35 activos",
      "Campos: tipo, área, responsable y estado",
      "12 registros con responsable vacío",
      "8 nombres de activo duplicados o ambiguos"
    ],
    sensitiveInformation: [
      "Números de serie reales",
      "Claves de licencia",
      "Ubicaciones físicas exactas de servidores",
      "Datos personales de responsables",
      "Contratos de proveedores"
    ],
    conditions: [
      "Trabajar solo con datos ficticios o agregados",
      "No inventar responsables ni fechas de vencimiento",
      "Marcar campos incompletos como pendientes",
      "No recomendar compras sin validación financiera"
    ],
    validator: "Administrador de activos y jefatura de sistemas",
    product: "Estructura de inventario, reglas de nombrado y lista de vacíos",
    centralRisk: "Completar inventarios con datos inventados o exponer información sensible"
  },
  {
    sector: "Tecnología y sistemas",
    title: "Revisión de requisitos de un módulo",
    level: "Avanzado",
    situation: "Un equipo cuenta con una lista ficticia de requisitos de un módulo interno. Hay ambigüedades, duplicados y posibles conflictos entre áreas.",
    objective: "Identificar vacíos, conflictos y preguntas de aclaración sin modificar el alcance.",
    availableData: [
      "22 requisitos ficticios numerados",
      "Tres áreas solicitantes distintas",
      "Cinco requisitos con verbos ambiguos",
      "Dos pares de requisitos potencialmente contradictorios"
    ],
    sensitiveInformation: [
      "Arquitectura interna real",
      "Credenciales y endpoints productivos",
      "Datos personales de usuarios",
      "Acuerdos contractuales con proveedores"
    ],
    conditions: [
      "No reescribir el alcance sin aprobación",
      "No inventar normas, plazos ni responsables",
      "Separar hechos observados de hipótesis",
      "Formular preguntas para el responsable del producto"
    ],
    validator: "Product owner y líder técnico del módulo",
    product: "Matriz de calidad de requisitos con preguntas de aclaración",
    centralRisk: "Cambiar el alcance o inventar especificaciones técnicas"
  },

  // —— Salud ——
  {
    sector: "Salud",
    title: "Organización de agenda de atención",
    level: "Intermedio",
    situation: "Una institución de salud presenta retrasos en la asignación de citas y necesita analizar la distribución de la demanda sin utilizar datos personales reales.",
    objective: "Proponer una estructura para analizar tiempos de espera, disponibilidad y prioridades de atención.",
    availableData: [
      "120 solicitudes de cita durante una semana",
      "Tiempo promedio de espera de 9 días",
      "Tres especialidades concentran el 65 % de las solicitudes",
      "Existen franjas con baja utilización"
    ],
    sensitiveInformation: [
      "Nombres de pacientes",
      "Números de identificación",
      "Diagnósticos",
      "Historias clínicas",
      "Datos de contacto"
    ],
    conditions: [
      "Trabajar únicamente con datos agregados o ficticios",
      "No emitir diagnósticos médicos",
      "No priorizar pacientes sin criterios clínicos autorizados",
      "Indicar qué información falta"
    ],
    validator: "Coordinador de servicio y profesional autorizado de la institución",
    product: "Tabla de oportunidades de mejora y preguntas para validar",
    centralRisk: "Usar información clínica sensible o formular recomendaciones médicas sin autorización",
    hints: {
      expectedResult: "Definan si entregarán una tabla u otro formato. Indiquen columnas o secciones, a quién va dirigida y qué decisiones NO incluye todavía.",
      requiredData: "Revisen la información disponible: solicitudes, tiempos, especialidades y franjas. Señalen qué usaría la IA y qué falta confirmar.",
      restrictedData: "Excluyan datos de pacientes e información clínica. Eviten pegar identificaciones, diagnósticos o contactos reales.",
      validation: "Indiquen cómo el coordinador de servicio contrastará la tabla y con qué criterios la aprobará antes de usarla."
    }
  },
  {
    sector: "Salud",
    title: "Análisis agregado de tiempos de espera",
    level: "Básico",
    situation: "Un centro de atención quiere comprender, con cifras agregadas ficticias, en qué puntos del flujo se acumulan esperas antes de la consulta.",
    objective: "Organizar indicadores de espera por etapa y señalar datos faltantes para un análisis confiable.",
    availableData: [
      "Tiempo promedio de registro: 18 minutos",
      "Tiempo promedio de espera en sala: 42 minutos",
      "Duración promedio de consulta: 15 minutos",
      "Datos de cinco jornadas ficticias"
    ],
    sensitiveInformation: [
      "Identificación de pacientes",
      "Motivos de consulta individuales",
      "Resultados de exámenes",
      "Datos de contacto"
    ],
    conditions: [
      "Usar solo datos agregados o ficticios",
      "No diagnosticar causas clínicas",
      "No proponer tratamientos",
      "Diferenciar hechos, supuestos y recomendaciones"
    ],
    validator: "Coordinación de calidad y jefe de servicio",
    product: "Tabla por etapa con hallazgos y preguntas de verificación",
    centralRisk: "Interpretar tiempos como falla clínica o usar datos personales"
  },
  {
    sector: "Salud",
    title: "Comunicación preventiva para pacientes",
    level: "Intermedio",
    situation: "El área de educación en salud prepara mensajes generales sobre hábitos preventivos para una campaña institucional, sin personalizar por paciente.",
    objective: "Borrador de mensajes claros, generales y no clínicos, listos para revisión institucional.",
    availableData: [
      "Temas autorizados: hidratación, actividad física y sueño",
      "Público objetivo: adultos de la comunidad",
      "Canal: cartelera digital y redes institucionales",
      "Tono: cercano, breve y verificable"
    ],
    sensitiveInformation: [
      "Historias clínicas",
      "Datos de pacientes individuales",
      "Indicaciones médicas personalizadas",
      "Resultados de laboratorio"
    ],
    conditions: [
      "No dar consejos médicos personalizados",
      "No inventar cifras, estudios ni normas",
      "Incluir llamada a consultar personal de salud",
      "Marcar afirmaciones que requieren validación institucional"
    ],
    validator: "Área de comunicaciones y profesional de salud autorizado",
    product: "Tres borradores de mensaje y lista de puntos a validar",
    centralRisk: "Emitir orientación clínica no autorizada o inventar evidencia"
  },
  {
    sector: "Salud",
    title: "Gestión de inventario de insumos médicos",
    level: "Avanzado",
    situation: "Una unidad de apoyo clínico maneja un inventario ficticio de insumos. Hay desbalances entre consumo reportado y existencias sin usar datos de pacientes.",
    objective: "Estructurar un análisis de existencias, rotación y alertas sin decidir compras ni uso clínico.",
    availableData: [
      "Inventario ficticio de 40 ítems",
      "Consumo semanal agregado de 12 ítems críticos",
      "Cinco ítems bajo mínimo declarado",
      "Dos ítems con posible vencimiento próximo (fechas ficticias)"
    ],
    sensitiveInformation: [
      "Datos de pacientes",
      "Órdenes médicas",
      "Precios contractuales confidenciales",
      "Datos de proveedores reales no autorizados"
    ],
    conditions: [
      "No recomendar tratamientos ni uso clínico",
      "No autorizar compras",
      "No inventar existencias ni fechas",
      "Separar hechos observados de supuestos"
    ],
    validator: "Responsable de almacén clínico y coordinación administrativa",
    product: "Tablero de alertas, supuestos y preguntas para validación",
    centralRisk: "Tomar decisiones de compra o clínicas sin autorización humana"
  },

  // —— Economía y finanzas ——
  {
    sector: "Economía y finanzas",
    title: "Análisis de desviación presupuestal",
    level: "Intermedio",
    situation: "Un área administrativa observa diferencias entre presupuesto y ejecución en un mes ficticio. Debe organizar hallazgos sin recomendar inversiones.",
    objective: "Estructurar un análisis de desviaciones por rubro e identificar información faltante.",
    availableData: [
      "Presupuesto mensual ficticio por seis rubros",
      "Ejecución del mes con tres rubros por encima del plan",
      "Un rubro con ejecución del 40 %",
      "Notas cualitativas incompletas del área"
    ],
    sensitiveInformation: [
      "Nómina detallada",
      "Datos bancarios",
      "Contratos confidenciales",
      "Identificación de terceros"
    ],
    conditions: [
      "No recomendar inversiones ni productos financieros",
      "No inventar cifras ni causas",
      "Diferenciar hechos, supuestos y recomendaciones",
      "Indicar qué falta para explicar cada desviación"
    ],
    validator: "Analista financiero y jefatura administrativa",
    product: "Tabla de desviaciones, hipótesis y preguntas de contraste",
    centralRisk: "Presentar hipótesis como hechos o dar consejo financiero no autorizado"
  },
  {
    sector: "Economía y finanzas",
    title: "Clasificación de gastos ficticios",
    level: "Básico",
    situation: "Un equipo recibe una lista ficticia de gastos con descripciones irregulares y necesita clasificarlos en categorías internas.",
    objective: "Proponer categorías consistentes y marcar registros ambiguos para revisión humana.",
    availableData: [
      "60 registros de gasto ficticios",
      "Cuatro categorías preliminares del área",
      "15 descripciones ambiguas",
      "Montos en moneda local sin impuestos desglosados"
    ],
    sensitiveInformation: [
      "Números de cuenta",
      "Datos de tarjetas",
      "Identificación de personas",
      "Documentos tributarios reales"
    ],
    conditions: [
      "Usar solo datos ficticios",
      "No inventar categorías oficiales no confirmadas",
      "No clasificar a la fuerza registros ambiguos",
      "Señalar supuestos usados"
    ],
    validator: "Contabilidad o control interno del área",
    product: "Tabla de clasificación con columna de ambigüedad",
    centralRisk: "Forzar categorías incorrectas o exponer datos financieros sensibles"
  },
  {
    sector: "Economía y finanzas",
    title: "Elaboración de resumen económico",
    level: "Intermedio",
    situation: "La dirección solicita un resumen de una página sobre el desempeño económico de un periodo ficticio, conservando cifras clave y límites del análisis.",
    objective: "Redactar un resumen ejecutivo claro sin omitir supuestos ni vacíos de información.",
    availableData: [
      "Ingresos y egresos agregados de tres meses ficticios",
      "Variación porcentual mensual",
      "Dos rubros que explican el 70 % del gasto",
      "Una meta de ahorro declarada por la dirección"
    ],
    sensitiveInformation: [
      "Datos personales de nómina",
      "Cuentas bancarias",
      "Negociaciones confidenciales",
      "Información tributaria individual"
    ],
    conditions: [
      "No recomendar inversiones",
      "No inventar tendencias futuras",
      "Conservar precisión de las cifras dadas",
      "Separar hechos de interpretación"
    ],
    validator: "Dirección administrativa y analista financiero",
    product: "Resumen ejecutivo de una página con supuestos explícitos",
    centralRisk: "Descontextualizar cifras o sugerir decisiones financieras"
  },
  {
    sector: "Economía y finanzas",
    title: "Comparación de escenarios financieros",
    level: "Avanzado",
    situation: "Un comité analiza tres escenarios ficticios de gasto para el próximo trimestre. Debe compararlos sin seleccionar una opción definitiva.",
    objective: "Construir una matriz comparativa con criterios, supuestos e información faltante.",
    availableData: [
      "Tres escenarios con costos totales ficticios",
      "Criterios preliminares: costo, plazo y riesgo operativo",
      "Restricción de no superar un techo presupuestal declarado",
      "Datos incompletos de impacto en personal"
    ],
    sensitiveInformation: [
      "Datos salariales individuales",
      "Cláusulas contractuales confidenciales",
      "Información bancaria",
      "Datos personales de proveedores"
    ],
    conditions: [
      "No recomendar inversiones ni productos financieros",
      "No elegir un escenario como decisión final",
      "No inventar cifras de impacto",
      "Exigir validación humana antes de cualquier decisión"
    ],
    validator: "Comité financiero y responsable presupuestal",
    product: "Matriz comparativa con supuestos y límites de recomendación",
    centralRisk: "Tomar o sugerir una decisión financiera sin autorización"
  },

  // —— Industria de alimentos ——
  {
    sector: "Industria de alimentos",
    title: "Control de calidad de un lote",
    level: "Intermedio",
    situation: "Un lote ficticio de producto presenta observaciones de calidad en inspección visual y de peso. El equipo debe organizar hallazgos sin reemplazar la validación normativa.",
    objective: "Estructurar hallazgos, severidad preliminar y preguntas para el área de calidad.",
    availableData: [
      "Resultados ficticios de 100 unidades inspeccionadas",
      "8 unidades fuera de rango de peso",
      "3 observaciones de empaque",
      "Criterios internos de aceptación declarados por el área"
    ],
    sensitiveInformation: [
      "Fórmulas secretas",
      "Datos de clientes",
      "Resultados de laboratorio no autorizados para divulgación",
      "Contratos con proveedores"
    ],
    conditions: [
      "No inventar normas ni límites legales",
      "No declarar conformidad normativa",
      "No inventar causas de falla",
      "Separar hechos observados de hipótesis"
    ],
    validator: "Analista de calidad y supervisor de producción",
    product: "Registro de hallazgos con severidad preliminar y preguntas",
    centralRisk: "Sustituir la validación normativa o inventar causas"
  },
  {
    sector: "Industria de alimentos",
    title: "Análisis de desperdicios",
    level: "Básico",
    situation: "Una planta registra desperdicios ficticios en tres puntos del proceso y quiere identificar dónde se concentra la pérdida.",
    objective: "Organizar cantidades por punto de proceso y señalar datos faltantes para explicar causas.",
    availableData: [
      "Desperdicio semanal ficticio en recepción, proceso y empaque",
      "Porcentajes relativos por punto",
      "Notas operativas incompletas de turno",
      "Meta interna de reducción declarada"
    ],
    sensitiveInformation: [
      "Costos unitarios confidenciales",
      "Datos de personal por turno",
      "Recetas o fórmulas",
      "Información de clientes"
    ],
    conditions: [
      "Usar solo datos agregados o ficticios",
      "No atribuir culpas a personas",
      "No inventar causas raíz",
      "Indicar qué evidencia falta"
    ],
    validator: "Supervisor de producción y área de mejora continua",
    product: "Tabla de desperdicios por punto y lista de evidencias faltantes",
    centralRisk: "Presentar hipótesis de causa como hechos confirmados"
  },
  {
    sector: "Industria de alimentos",
    title: "Plan de trazabilidad",
    level: "Avanzado",
    situation: "El área de calidad quiere mejorar la trazabilidad de lotes ficticios desde recepción hasta despacho, con registros incompletos hoy.",
    objective: "Proponer una estructura de registros y puntos de control sin inventar requisitos legales.",
    availableData: [
      "Flujo ficticio: recepción, almacenamiento, proceso, empaque y despacho",
      "Campos actuales incompletos en dos etapas",
      "Códigos de lote usados de forma inconsistente",
      "Tres incidentes ficticios de seguimiento incompleto"
    ],
    sensitiveInformation: [
      "Datos de proveedores reales no autorizados",
      "Información comercial confidencial",
      "Datos personales de operadores",
      "Documentación regulatoria no pública"
    ],
    conditions: [
      "No inventar normas ni certificaciones",
      "No afirmar cumplimiento legal",
      "Marcar supuestos claramente",
      "Proponer preguntas para el responsable de calidad"
    ],
    validator: "Responsable de calidad y jefatura de operaciones",
    product: "Esquema de trazabilidad, campos mínimos y preguntas de validación",
    centralRisk: "Inventar obligaciones normativas o afirmar cumplimiento sin evidencia"
  },
  {
    sector: "Industria de alimentos",
    title: "Revisión de etiquetado",
    level: "Intermedio",
    situation: "Un equipo revisa borradores ficticios de etiquetas para detectar inconsistencias de información antes de la validación normativa oficial.",
    objective: "Listar inconsistencias observables y preguntas para el área legal/calidad, sin declarar conformidad.",
    availableData: [
      "Tres borradores de etiqueta ficticios",
      "Lista de campos esperados por el área interna",
      "Dos diferencias entre etiqueta y ficha técnica ficticia",
      "Idioma y público objetivo definidos"
    ],
    sensitiveInformation: [
      "Fórmulas",
      "Datos de proveedores",
      "Información comercial no publicada",
      "Dictámenes legales internos"
    ],
    conditions: [
      "No reemplazar la validación normativa",
      "No inventar requisitos legales",
      "No afirmar que la etiqueta está aprobada",
      "Diferenciar observaciones de interpretaciones"
    ],
    validator: "Área de calidad y revisión normativa autorizada",
    product: "Lista de inconsistencias y checklist de preguntas",
    centralRisk: "Declarar conformidad legal sin autoridad competente"
  },

  // —— Manufactura ——
  {
    sector: "Manufactura",
    title: "Análisis de causas de defectos",
    level: "Intermedio",
    situation: "Una línea de ensamble reporta un aumento ficticio de defectos en dos turnos. El equipo debe organizar posibles causas sin cerrar el diagnóstico.",
    objective: "Construir una matriz causa-evidencia-acción preliminar con información faltante explícita.",
    availableData: [
      "Tasa de defectos de cuatro semanas ficticias",
      "Tipos de defecto más frecuentes",
      "Notas de operadores sin estandarizar",
      "Cambio reciente de un proveedor de componente (dato declarado)"
    ],
    sensitiveInformation: [
      "Datos personales de operadores",
      "Diseños propietarios",
      "Costos confidenciales",
      "Contratos con proveedores"
    ],
    conditions: [
      "No afirmar una causa raíz sin evidencia",
      "No atribuir culpabilidad personal",
      "Separar hechos, supuestos y recomendaciones",
      "Indicar pruebas pendientes"
    ],
    validator: "Ingeniería de procesos y supervisor de calidad",
    product: "Matriz causa-evidencia-acción y lista de pruebas pendientes",
    centralRisk: "Cerrar un diagnóstico técnico sin evidencia validada"
  },
  {
    sector: "Manufactura",
    title: "Plan de mantenimiento preventivo",
    level: "Básico",
    situation: "El área de mantenimiento quiere organizar un calendario preventivo ficticio para equipos críticos a partir de frecuencias declaradas.",
    objective: "Proponer una estructura de plan preventivo y señalar datos faltantes antes de ejecutarlo.",
    availableData: [
      "Lista ficticia de 10 equipos críticos",
      "Frecuencias sugeridas por el fabricante (declaradas)",
      "Historial agregado de paradas del último mes",
      "Disponibilidad de dos técnicos por turno"
    ],
    sensitiveInformation: [
      "Manuales propietarios no autorizados",
      "Datos personales del personal",
      "Costos de repuestos confidenciales",
      "Accesos a sistemas de control"
    ],
    conditions: [
      "No inventar frecuencias ni repuestos",
      "No autorizar intervenciones",
      "Marcar supuestos",
      "Exigir validación del responsable de mantenimiento"
    ],
    validator: "Jefe de mantenimiento y coordinación de producción",
    product: "Borrador de calendario preventivo con vacíos marcados",
    centralRisk: "Programar intervenciones sin validación técnica humana"
  },
  {
    sector: "Manufactura",
    title: "Control de producción",
    level: "Intermedio",
    situation: "Una planta compara plan versus producción real de una semana ficticia y necesita visualizar desviaciones por línea.",
    objective: "Organizar un tablero de control con desviaciones, supuestos e información faltante.",
    availableData: [
      "Meta diaria por tres líneas",
      "Producción real de cinco días",
      "Minutos de parada reportados por línea",
      "Dos líneas con desviación superior al 10 %"
    ],
    sensitiveInformation: [
      "Datos salariales",
      "Información de clientes",
      "Costos unitarios confidenciales",
      "Datos personales de operarios"
    ],
    conditions: [
      "No inventar cifras de producción",
      "No decidir cambios de turno sin autorización",
      "Diferenciar hechos de interpretación",
      "Señalar causas solo como hipótesis"
    ],
    validator: "Supervisor de producción y planeación",
    product: "Tablero plan vs. real con alertas y preguntas",
    centralRisk: "Tomar decisiones operativas con datos incompletos o inventados"
  },
  {
    sector: "Manufactura",
    title: "Priorización de órdenes de trabajo",
    level: "Avanzado",
    situation: "El taller tiene más órdenes de trabajo ficticias que capacidad disponible. Debe proponer criterios de priorización sin asignar recursos definitivamente.",
    objective: "Definir criterios comparables, marcar restricciones desconocidas y dejar la decisión al responsable.",
    availableData: [
      "18 órdenes de trabajo ficticias",
      "Capacidad estimada de 12 órdenes en la semana",
      "Criterios preliminares: seguridad, impacto en línea y antigüedad",
      "Tres órdenes marcadas como urgentes por solicitantes"
    ],
    sensitiveInformation: [
      "Datos personales",
      "Costos internos confidenciales",
      "Información contractual",
      "Accesos a sistemas de planta"
    ],
    conditions: [
      "No aprobar ni rechazar órdenes",
      "No inventar tiempos de ejecución",
      "Exponer supuestos y datos faltantes",
      "Mantener la decisión en el responsable humano"
    ],
    validator: "Jefe de taller y planeación de mantenimiento",
    product: "Matriz de priorización con criterios y límites",
    centralRisk: "Priorizar sin restricciones reales o asumir aprobación automática"
  },

  // —— Logística y cadena de suministro ——
  {
    sector: "Logística y cadena de suministro",
    title: "Retrasos en entregas",
    level: "Intermedio",
    situation: "Un operador logístico ficticio registra retrasos en entregas de la última semana y necesita organizar causas posibles e impactos operativos.",
    objective: "Clasificar retrasos por patrón observable y formular preguntas de verificación.",
    availableData: [
      "85 entregas ficticias en una semana",
      "22 entregas con retraso",
      "Tres zonas concentran la mayoría de retrasos",
      "Notas de conductor incompletas en 10 casos"
    ],
    sensitiveInformation: [
      "Datos personales de clientes",
      "Direcciones exactas reales",
      "Información de conductores",
      "Contratos con transportadores"
    ],
    conditions: [
      "Usar datos agregados o ficticios",
      "No inventar causas de retraso",
      "No comprometer nuevas fechas de entrega",
      "Separar hechos, supuestos y recomendaciones"
    ],
    validator: "Coordinador de operaciones y servicio al cliente logístico",
    product: "Tabla de patrones de retraso y preguntas de validación",
    centralRisk: "Prometer tiempos de entrega o inventar causas"
  },
  {
    sector: "Logística y cadena de suministro",
    title: "Optimización preliminar de rutas ficticias",
    level: "Avanzado",
    situation: "El equipo quiere explorar una reorganización preliminar de rutas ficticias urbanas, sin afirmar que el resultado es óptimo ni operativo.",
    objective: "Proponer criterios de comparación entre rutas y señalar restricciones no confirmadas.",
    availableData: [
      "Cinco rutas ficticias con número de paradas",
      "Tiempos estimados declarados por el área",
      "Ventanas horarias parciales",
      "Capacidad de tres vehículos"
    ],
    sensitiveInformation: [
      "Ubicaciones reales de clientes",
      "Datos personales",
      "Información de seguridad de flota",
      "Costos contractuales"
    ],
    conditions: [
      "No afirmar optimalidad",
      "No inventar distancias ni tiempos",
      "Marcar supuestos de tráfico y restricciones",
      "Exigir validación operativa humana"
    ],
    validator: "Planeador de rutas y jefe de operaciones",
    product: "Comparación de escenarios de ruta con supuestos explícitos",
    centralRisk: "Presentar una ruta preliminar como plan aprobado"
  },
  {
    sector: "Logística y cadena de suministro",
    title: "Control de inventario",
    level: "Básico",
    situation: "Un centro de distribución maneja un inventario ficticio con diferencias entre sistema y conteo físico en algunos ítems.",
    objective: "Organizar diferencias, posibles explicaciones pendientes y datos necesarios para conciliar.",
    availableData: [
      "Conteo físico ficticio de 50 SKU",
      "Diferencias en 7 SKU",
      "Movimientos agregados de la semana",
      "Política interna de ajuste pendiente de confirmación"
    ],
    sensitiveInformation: [
      "Datos de clientes",
      "Costos unitarios confidenciales",
      "Ubicaciones de alto valor no autorizadas",
      "Datos personales de personal de bodega"
    ],
    conditions: [
      "No autorizar ajustes de inventario",
      "No inventar explicaciones",
      "Usar solo datos ficticios o agregados",
      "Indicar evidencia requerida"
    ],
    validator: "Jefe de bodega y control de inventarios",
    product: "Tabla de diferencias y checklist de conciliación",
    centralRisk: "Ajustar inventarios o inventar movimientos sin evidencia"
  },
  {
    sector: "Logística y cadena de suministro",
    title: "Evaluación de proveedores",
    level: "Intermedio",
    situation: "Compras dispone de indicadores ficticios de cuatro proveedores y necesita comparar desempeño sin seleccionar al ganador.",
    objective: "Armar una matriz de evaluación con criterios, vacíos y límites de la recomendación.",
    availableData: [
      "Indicadores de puntualidad, calidad y respuesta",
      "Datos de tres meses ficticios",
      "Un proveedor con baja puntualidad",
      "Criterios preliminares del área de compras"
    ],
    sensitiveInformation: [
      "Condiciones comerciales confidenciales",
      "Datos bancarios de proveedores",
      "Cláusulas contractuales",
      "Datos personales de contactos"
    ],
    conditions: [
      "No seleccionar ni descalificar proveedores",
      "No inventar indicadores",
      "No asumir políticas de compras no confirmadas",
      "Dejar la decisión al responsable humano"
    ],
    validator: "Analista de compras y comité de proveedores",
    product: "Matriz comparativa con supuestos e información faltante",
    centralRisk: "Recomendar adjudicación sin validación contractual y humana"
  },

  // —— Educación ——
  {
    sector: "Educación",
    title: "Diseño de una actividad",
    level: "Básico",
    situation: "Una docente necesita diseñar una actividad de 60 minutos sobre pensamiento crítico, alineada a un resultado de aprendizaje declarado.",
    objective: "Proponer una secuencia de actividad con tiempos, productos del estudiante y criterios de observación.",
    availableData: [
      "Resultado de aprendizaje declarado",
      "Duración: 60 minutos",
      "Grupo estimado de 30 estudiantes",
      "Recursos disponibles: proyector y material impreso"
    ],
    sensitiveInformation: [
      "Datos personales de estudiantes",
      "Calificaciones individuales",
      "Información familiar",
      "Diagnósticos o condiciones personales"
    ],
    conditions: [
      "No usar datos reales de estudiantes",
      "No inventar lineamientos institucionales",
      "Mantener la actividad evaluable y realista",
      "Señalar supuestos pedagógicos"
    ],
    validator: "Docente responsable y coordinación académica",
    product: "Guion de actividad con tiempos y evidencia de aprendizaje",
    centralRisk: "Diseñar una actividad no alineada o con datos sensibles de estudiantes"
  },
  {
    sector: "Educación",
    title: "Organización de resultados de aprendizaje",
    level: "Intermedio",
    situation: "Un programa tiene resultados de aprendizaje ficticios dispersos y necesita organizarlos por unidad, evidencia y nivel de complejidad.",
    objective: "Proponer una matriz de organización y detectar solapamientos o vacíos.",
    availableData: [
      "12 resultados de aprendizaje ficticios",
      "Tres unidades temáticas",
      "Evidencias tentativas declaradas por el equipo docente",
      "Dos resultados con redacción ambigua"
    ],
    sensitiveInformation: [
      "Datos de estudiantes",
      "Evaluaciones individuales",
      "Información laboral de docentes",
      "Documentos institucionales no públicos"
    ],
    conditions: [
      "No modificar el currículo oficial sin autorización",
      "No inventar competencias institucionales",
      "Marcar ambigüedades",
      "Separar hechos de propuestas"
    ],
    validator: "Coordinación académica del programa",
    product: "Matriz resultado-unidad-evidencia con observaciones",
    centralRisk: "Alterar el currículo o inventar requisitos institucionales"
  },
  {
    sector: "Educación",
    title: "Retroalimentación formativa",
    level: "Intermedio",
    situation: "Docentes quieren mejorar la calidad de la retroalimentación formativa sobre trabajos ficticios, sin calificar de forma definitiva.",
    objective: "Diseñar una guía de retroalimentación clara, respetuosa y orientada a la mejora.",
    availableData: [
      "Criterios de evaluación declarados",
      "Tres ejemplos de trabajos ficticios con fortalezas y debilidades",
      "Tono institucional: constructivo y específico",
      "Espacio máximo de un párrafo por criterio"
    ],
    sensitiveInformation: [
      "Nombres reales de estudiantes",
      "Calificaciones oficiales",
      "Comentarios personales sensibles",
      "Datos de contacto"
    ],
    conditions: [
      "Usar solo trabajos ficticios",
      "No emitir calificación final",
      "No incluir juicios sobre la persona",
      "Enfocarse en evidencias del trabajo"
    ],
    validator: "Docente titular y área de desarrollo pedagógico",
    product: "Plantilla de retroalimentación y ejemplos modelados",
    centralRisk: "Emitir juicios personales o calificaciones no autorizadas"
  },
  {
    sector: "Educación",
    title: "Análisis agregado de asistencia",
    level: "Avanzado",
    situation: "Una coordinación revisa asistencia agregada ficticia por grupo y jornada para detectar patrones, sin identificar estudiantes.",
    objective: "Analizar patrones agregados y formular preguntas de seguimiento institucional.",
    availableData: [
      "Asistencia semanal agregada de cuatro grupos",
      "Porcentajes por jornada mañana/tarde",
      "Dos grupos con caída en la tercera semana",
      "Registro de actividades especiales en una fecha"
    ],
    sensitiveInformation: [
      "Listados nominativos",
      "Documentos de identidad",
      "Motivos personales de ausencia",
      "Datos de contacto de familias"
    ],
    conditions: [
      "Trabajar solo con datos agregados o ficticios",
      "No identificar estudiantes",
      "No inventar causas de inasistencia",
      "Indicar qué información falta"
    ],
    validator: "Coordinación académica y bienestar estudiantil",
    product: "Informe agregado de patrones y preguntas de seguimiento",
    centralRisk: "Reidentificar estudiantes o atribuir causas sin evidencia"
  },

  // —— Construcción e infraestructura ——
  {
    sector: "Construcción e infraestructura",
    title: "Seguimiento de obra",
    level: "Básico",
    situation: "Una obra ficticia reporta avance físico semanal por frentes. La dirección necesita un resumen claro de estado y alertas.",
    objective: "Organizar el avance por frente, desviaciones observables y preguntas para el residente de obra.",
    availableData: [
      "Cinco frentes de obra con porcentaje de avance",
      "Meta semanal declarada",
      "Dos frentes por debajo de la meta",
      "Registro fotográfico ficticio descrito en notas"
    ],
    sensitiveInformation: [
      "Datos personales de trabajadores",
      "Contratos y valores confidenciales",
      "Planos propietarios no autorizados",
      "Datos de seguridad no públicos"
    ],
    conditions: [
      "No inventar porcentajes de avance",
      "No modificar el cronograma oficial",
      "Separar hechos de interpretación",
      "Indicar información faltante"
    ],
    validator: "Residente de obra y director de proyecto",
    product: "Resumen semanal por frente con alertas",
    centralRisk: "Reportar avance inventado o minimizar riesgos de obra"
  },
  {
    sector: "Construcción e infraestructura",
    title: "Revisión de cronograma",
    level: "Intermedio",
    situation: "El cronograma ficticio de una obra muestra actividades, dependencias y fechas. Se sospechan inconsistencias.",
    objective: "Identificar inconsistencias potenciales y preguntas técnicas, sin declarar una ruta crítica definitiva.",
    availableData: [
      "Lista de 20 actividades ficticias",
      "Dependencias declaradas entre 12 de ellas",
      "Tres fechas de hito",
      "Una actividad predecesora con fecha posterior a su sucesora"
    ],
    sensitiveInformation: [
      "Valores contractuales",
      "Datos personales",
      "Cláusulas de multa",
      "Información de proveedores no autorizada"
    ],
    conditions: [
      "No declarar ruta crítica sin datos completos",
      "No inventar duraciones",
      "Marcar supuestos",
      "Formular preguntas al equipo técnico"
    ],
    validator: "Programador de obra y director de proyecto",
    product: "Lista de alertas de cronograma y preguntas de validación",
    centralRisk: "Afirmar una ruta crítica o fechas sin evidencia completa"
  },
  {
    sector: "Construcción e infraestructura",
    title: "Control de materiales",
    level: "Intermedio",
    situation: "El almacén de obra registra entradas y salidas ficticias de materiales críticos con posibles faltantes.",
    objective: "Estructurar un control de materiales y conciliación preliminar sin autorizar ajustes.",
    availableData: [
      "Kardex ficticio de 15 materiales",
      "Entradas y salidas de dos semanas",
      "Tres materiales con saldo negativo aparente",
      "Solicitudes de obra parcialmente registradas"
    ],
    sensitiveInformation: [
      "Precios contractuales",
      "Datos de proveedores",
      "Información de seguridad del sitio",
      "Datos personales del personal"
    ],
    conditions: [
      "No autorizar compras ni ajustes",
      "No inventar cantidades",
      "Usar datos ficticios",
      "Señalar evidencias faltantes"
    ],
    validator: "Almacenista de obra y residente",
    product: "Tabla de conciliación y checklist de evidencias",
    centralRisk: "Ajustar inventarios o solicitar compras sin validación"
  },
  {
    sector: "Construcción e infraestructura",
    title: "Informe de hallazgos de calidad",
    level: "Avanzado",
    situation: "Inspecciones ficticias por disciplina detectaron hallazgos de distinta severidad. Se requiere consolidarlos sin alterar criterios.",
    objective: "Consolidar hallazgos por disciplina, severidad y estado, con tendencias observables.",
    availableData: [
      "18 hallazgos ficticios clasificados",
      "Disciplinas: estructural, eléctrica y acabados",
      "Estados: abierto, en corrección y cerrado",
      "Criterios internos de severidad declarados"
    ],
    sensitiveInformation: [
      "Datos personales de inspectores o contratistas",
      "Valores de reclamaciones",
      "Documentación legal",
      "Planos no autorizados"
    ],
    conditions: [
      "No cambiar severidad sin criterios",
      "No inventar evidencias",
      "No atribuir culpabilidad personal",
      "Diferenciar hechos y recomendaciones"
    ],
    validator: "Inspector de calidad y director de obra",
    product: "Informe consolidado de hallazgos y tendencias",
    centralRisk: "Alterar severidad o inventar evidencias de calidad"
  },

  // —— Gestión ambiental ——
  {
    sector: "Gestión ambiental",
    title: "Clasificación de residuos",
    level: "Básico",
    situation: "Una sede registra residuos ficticios mezclados y necesita mejorar la clasificación en puntos ecológicos.",
    objective: "Proponer una guía práctica de clasificación y señales de error frecuente.",
    availableData: [
      "Tipos de residuo declarados por la sede",
      "Volúmenes semanales agregados ficticios",
      "Observaciones de contaminación en dos puntos",
      "Campaña interna de sensibilización planificada"
    ],
    sensitiveInformation: [
      "Datos personales de personal",
      "Contratos con gestores",
      "Información de residuos peligrosos detallada no autorizada",
      "Datos de ubicaciones sensibles"
    ],
    conditions: [
      "No inventar normas ambientales",
      "No afirmar cumplimiento legal",
      "Usar datos agregados o ficticios",
      "Marcar supuestos"
    ],
    validator: "Coordinador ambiental de la sede",
    product: "Guía de clasificación y lista de errores frecuentes",
    centralRisk: "Inventar obligaciones normativas o declarar cumplimiento"
  },
  {
    sector: "Gestión ambiental",
    title: "Seguimiento de consumo de agua",
    level: "Intermedio",
    situation: "Una instalación quiere analizar el consumo de agua con lecturas ficticias mensuales y detectar variaciones relevantes.",
    objective: "Organizar indicadores de consumo, variaciones y preguntas para mantenimiento.",
    availableData: [
      "Consumo mensual ficticio de 12 meses",
      "Comparación con meta interna de ahorro",
      "Dos picos en temporada seca",
      "Registro incompleto de fugas reportadas"
    ],
    sensitiveInformation: [
      "Datos de facturación confidenciales no autorizados",
      "Información personal",
      "Planos de redes no públicos",
      "Contratos de servicios"
    ],
    conditions: [
      "No inventar lecturas",
      "No diagnosticar fallas técnicas definitivas",
      "Separar hechos de hipótesis",
      "Indicar datos faltantes"
    ],
    validator: "Gestión ambiental y mantenimiento de la sede",
    product: "Tablero de consumo con alertas y preguntas",
    centralRisk: "Afirmar causas técnicas sin inspección validada"
  },
  {
    sector: "Gestión ambiental",
    title: "Plan de acciones ambientales",
    level: "Intermedio",
    situation: "El comité ambiental dispone de hallazgos ficticios de una auditoría interna y necesita priorizar acciones de mejora.",
    objective: "Proponer un plan preliminar de acciones con responsables genéricos, plazos tentativos y dependencias.",
    availableData: [
      "10 hallazgos ficticios priorizados por el comité",
      "Recursos limitados de dos personas",
      "Horizonte de tres meses",
      "Criterios: impacto, esfuerzo y urgencia"
    ],
    sensitiveInformation: [
      "Sanciones o procesos legales",
      "Datos personales",
      "Información confidencial de terceros",
      "Documentos de autoridad ambiental no públicos"
    ],
    conditions: [
      "No inventar obligaciones legales",
      "No asignar personas reales sin autorización",
      "Marcar plazos como tentativos",
      "Exigir validación del comité"
    ],
    validator: "Comité ambiental y responsable de sede",
    product: "Plan de acciones priorizado con supuestos",
    centralRisk: "Comprometer plazos o cumplimiento normativo sin autoridad"
  },
  {
    sector: "Gestión ambiental",
    title: "Análisis de indicadores",
    level: "Avanzado",
    situation: "La organización consolida indicadores ambientales ficticios de energía, agua y residuos. Hay metas y brechas, pero faltan metas en algunos indicadores.",
    objective: "Analizar brechas, calidad de los indicadores e información faltante para la toma de decisiones.",
    availableData: [
      "Tablero ficticio con nueve indicadores",
      "Metas definidas en seis de ellos",
      "Tres indicadores con tendencia desfavorable",
      "Notas metodológicas incompletas"
    ],
    sensitiveInformation: [
      "Datos de instalaciones sensibles",
      "Información contractual",
      "Datos personales",
      "Reportes regulatorios no públicos"
    ],
    conditions: [
      "No inventar metas ni metodologías",
      "No declarar cumplimiento normativo",
      "Diferenciar hechos, supuestos y recomendaciones",
      "Señalar limitaciones del análisis"
    ],
    validator: "Líder de sostenibilidad y dirección administrativa",
    product: "Informe de brechas, calidad de datos y preguntas clave",
    centralRisk: "Sobreinterpretar indicadores incompletos o inventar metas"
  },

  // —— Talento humano ——
  {
    sector: "Talento humano",
    title: "Plan de capacitación",
    level: "Básico",
    situation: "El área de talento humano quiere organizar un plan de capacitación ficticio a partir de necesidades agregadas reportadas por jefaturas.",
    objective: "Estructurar un plan preliminar por tema, público y formato, sin asignar personas reales.",
    availableData: [
      "Necesidades agregadas de cinco áreas",
      "Presupuesto formativo ficticio limitado",
      "Formatos disponibles: taller, virtual y guía",
      "Horizonte de un trimestre"
    ],
    sensitiveInformation: [
      "Evaluaciones de desempeño individuales",
      "Datos personales de trabajadores",
      "Historial disciplinario",
      "Información de salud"
    ],
    conditions: [
      "Usar solo necesidades agregadas o ficticias",
      "No exponer datos individuales",
      "No inventar proveedores ni costos exactos",
      "Marcar supuestos"
    ],
    validator: "Analista de aprendizaje y desarrollo y jefatura de TH",
    product: "Borrador de plan trimestral con prioridades y vacíos",
    centralRisk: "Usar datos individuales sensibles o inventar costos"
  },
  {
    sector: "Talento humano",
    title: "Organización de perfiles de cargo",
    level: "Intermedio",
    situation: "Hay descripciones de cargo ficticias inconsistentes en formato y nivel de detalle. Se requiere estandarizar sin redefinir salarios.",
    objective: "Proponer una plantilla común y detectar vacíos en perfiles existentes.",
    availableData: [
      "Ocho perfiles ficticios de cargo",
      "Campos actuales irregulares",
      "Competencias genéricas usadas por el área",
      "Niveles: asistencial, profesional y coordinación"
    ],
    sensitiveInformation: [
      "Salarios",
      "Datos personales",
      "Evaluaciones individuales",
      "Información disciplinaria"
    ],
    conditions: [
      "No definir ni sugerir salarios",
      "No inventar requisitos legales de cargo",
      "No identificar personas",
      "Separar hechos de propuestas de estandarización"
    ],
    validator: "Analista de cargos y compensación / jefatura de TH",
    product: "Plantilla de perfil y matriz de vacíos por cargo",
    centralRisk: "Introducir criterios salariales o requisitos no autorizados"
  },
  {
    sector: "Talento humano",
    title: "Análisis agregado de clima laboral",
    level: "Avanzado",
    situation: "Se dispone de resultados agregados ficticios de una encuesta de clima. La dirección quiere un resumen de hallazgos sin reidentificar personas.",
    objective: "Resumir dimensiones con mayores brechas y formular preguntas de exploración institucional.",
    availableData: [
      "Resultados agregados por dimensión",
      "Participación declarada del 72 %",
      "Tres dimensiones bajo el umbral interno",
      "Comentarios cualitativos anonimizados de ejemplo"
    ],
    sensitiveInformation: [
      "Respuestas individuales",
      "Identificación de personas",
      "Comentarios que permitan reidentificar",
      "Datos de salud o situaciones personales"
    ],
    conditions: [
      "Trabajar solo con datos agregados o ficticios",
      "No reidentificar participantes",
      "No inventar causas",
      "Evitar conclusiones punitivas"
    ],
    validator: "Jefatura de talento humano y dirección de área",
    product: "Resumen de brechas y guía de preguntas de diálogo",
    centralRisk: "Reidentificar personas o convertir percepciones en sanciones"
  },
  {
    sector: "Talento humano",
    title: "Plan de comunicaciones internas",
    level: "Intermedio",
    situation: "Se lanzará un cambio organizacional ficticio y el área necesita un plan de comunicaciones internas claro y escalonado.",
    objective: "Diseñar mensajes por audiencia interna, canal y momento, sin prometer condiciones laborales no autorizadas.",
    availableData: [
      "Audiencias: dirección, mandos medios y equipos operativos",
      "Canales disponibles: correo, reunión y cartelera digital",
      "Fecha tentativa de anuncio",
      "Mensajes clave autorizados por comunicaciones"
    ],
    sensitiveInformation: [
      "Datos personales",
      "Información salarial",
      "Detalles no autorizados del cambio",
      "Negociaciones confidenciales"
    ],
    conditions: [
      "No prometer condiciones no aprobadas",
      "No inventar fechas definitivas",
      "Usar solo mensajes clave autorizados",
      "Marcar lo pendiente por confirmar"
    ],
    validator: "Comunicaciones internas y jefatura de TH",
    product: "Plan de mensajes por audiencia y cronograma tentativo",
    centralRisk: "Comunicar promesas o información no autorizada"
  },

  // —— Servicio al cliente ——
  {
    sector: "Servicio al cliente",
    title: "Clasificación de quejas ficticias",
    level: "Básico",
    situation: "El centro de contacto recibe quejas ficticias con textos libres y necesita clasificarlas para análisis de tendencias.",
    objective: "Definir categorías consistentes y marcar casos ambiguos para revisión humana.",
    availableData: [
      "70 quejas ficticias de una semana",
      "Categorías preliminares del área",
      "12 textos ambiguos o mixtos",
      "Canal: chat y correo"
    ],
    sensitiveInformation: [
      "Nombres reales de clientes",
      "Documentos de identidad",
      "Datos de contacto",
      "Información financiera del cliente"
    ],
    conditions: [
      "Usar solo casos ficticios o anonimizados",
      "No inventar categorías oficiales no confirmadas",
      "No resolver casos individuales",
      "Señalar ambigüedades"
    ],
    validator: "Coordinador de experiencia del cliente",
    product: "Tabla de clasificación con tasa de ambigüedad",
    centralRisk: "Exponer datos de clientes o forzar clasificaciones incorrectas"
  },
  {
    sector: "Servicio al cliente",
    title: "Resumen de motivos de contacto",
    level: "Intermedio",
    situation: "La jefatura necesita un resumen ejecutivo de motivos de contacto ficticios del mes para priorizar mejoras de servicio.",
    objective: "Consolidar motivos frecuentes, variaciones y oportunidades preliminares sin decidir cambios de política.",
    availableData: [
      "Volumen mensual ficticio por motivo",
      "Comparación con el mes anterior",
      "Tiempo promedio de atención por motivo",
      "Tres motivos concentran el 60 % de contactos"
    ],
    sensitiveInformation: [
      "Datos personales de clientes",
      "Grabaciones reales",
      "Información de cuentas",
      "Datos de agentes individuales"
    ],
    conditions: [
      "Usar datos agregados o ficticios",
      "No evaluar desempeños individuales",
      "No inventar cifras",
      "Separar hechos de recomendaciones"
    ],
    validator: "Jefatura de servicio al cliente",
    product: "Resumen ejecutivo de motivos y alertas",
    centralRisk: "Tomar decisiones de política de servicio sin validación"
  },
  {
    sector: "Servicio al cliente",
    title: "Guion de respuesta",
    level: "Intermedio",
    situation: "El equipo necesita un guion de respuesta para un motivo frecuente ficticio, manteniendo tono institucional y límites de lo que puede prometerse.",
    objective: "Redactar un guion con variantes, frases prohibidas y puntos de escalamiento.",
    availableData: [
      "Motivo frecuente: demora en respuesta",
      "Tono: empático, claro y breve",
      "Información que sí puede compartirse (declarada)",
      "Casos que deben escalarse a un supervisor"
    ],
    sensitiveInformation: [
      "Datos del cliente",
      "Información interna no autorizada",
      "Compensaciones no aprobadas",
      "Datos de otros casos"
    ],
    conditions: [
      "No prometer compensaciones ni plazos no autorizados",
      "No inventar políticas",
      "Incluir escalamiento humano",
      "Marcar supuestos del guion"
    ],
    validator: "Calidad de servicio y supervisión del contacto",
    product: "Guion con variantes y lista de promesas no permitidas",
    centralRisk: "Prometer soluciones, plazos o compensaciones no autorizadas"
  },
  {
    sector: "Servicio al cliente",
    title: "Identificación de oportunidades de mejora",
    level: "Avanzado",
    situation: "A partir de quejas y motivos ficticios, el área quiere identificar oportunidades de mejora de proceso, no solo respuestas reactivas.",
    objective: "Priorizar oportunidades con criterios explícitos e información faltante.",
    availableData: [
      "Top 5 motivos ficticios del trimestre",
      "Impacto estimado en volumen de contactos",
      "Esfuerzo percibido por el área (alto/medio/bajo)",
      "Dos iniciativas previas con resultados parciales"
    ],
    sensitiveInformation: [
      "Datos personales",
      "Información contractual",
      "Costos confidenciales",
      "Evaluaciones individuales de agentes"
    ],
    conditions: [
      "No aprobar proyectos",
      "No inventar impactos cuantitativos",
      "Diferenciar hechos, supuestos y recomendaciones",
      "Dejar la priorización final al responsable humano"
    ],
    validator: "Comité de experiencia del cliente",
    product: "Matriz de oportunidades con criterios y vacíos",
    centralRisk: "Priorizar mejoras con datos inventados o sin validación"
  },

  // —— Administración y gestión de proyectos ——
  {
    sector: "Administración y gestión de proyectos",
    title: "Informe semanal de avance",
    level: "Básico",
    situation: "Un proyecto ficticio presenta retrasos en dos actividades. La gerencia solicita un resumen ejecutivo con avance, causas posibles, impactos y próximos pasos.",
    objective: "Elaborar un informe ejecutivo estructurado sin inventar cifras ni decisiones.",
    availableData: [
      "Porcentaje de avance declarado por el equipo",
      "Dos actividades con retraso",
      "Hito de la próxima semana",
      "Riesgos ya registrados en el control del proyecto"
    ],
    sensitiveInformation: [
      "Datos personales del equipo",
      "Contratos y valores confidenciales",
      "Credenciales de sistemas",
      "Información de clientes no autorizada"
    ],
    conditions: [
      "No inventar causas, fechas ni porcentajes",
      "Diferenciar hechos, supuestos y recomendaciones",
      "Marcar información pendiente por confirmar",
      "No tomar decisiones en nombre de la gerencia"
    ],
    validator: "Gerente de proyecto y sponsor",
    product: "Informe ejecutivo estructurado",
    centralRisk: "Inventar causas, fechas o porcentajes no suministrados"
  },
  {
    sector: "Administración y gestión de proyectos",
    title: "Matriz de riesgos",
    level: "Intermedio",
    situation: "Un proyecto ficticio inicia una fase crítica. El equipo necesita identificar eventos, causas, consecuencias, controles y acciones de tratamiento.",
    objective: "Construir una matriz de riesgos priorizada con criterios explícitos e información faltante.",
    availableData: [
      "Alcance y fase crítica declarados",
      "Lista preliminar de riesgos del equipo",
      "Escala interna de probabilidad e impacto",
      "Controles existentes parcialmente documentados"
    ],
    sensitiveInformation: [
      "Información contractual confidencial",
      "Datos personales",
      "Vulnerabilidades técnicas detalladas",
      "Información financiera sensible"
    ],
    conditions: [
      "No asignar probabilidades sin criterios",
      "No inventar controles existentes",
      "Separar hechos de hipótesis",
      "Exigir validación del gerente de proyecto"
    ],
    validator: "Gerente de proyecto y comité de riesgos",
    product: "Matriz de riesgos priorizada",
    centralRisk: "Asignar probabilidades o impactos sin criterios definidos"
  },
  {
    sector: "Administración y gestión de proyectos",
    title: "Solicitud de cambio",
    level: "Avanzado",
    situation: "Un cliente solicita ampliar el alcance de un proyecto ficticio. El equipo debe estructurar preguntas, impactos potenciales y campos requeridos para evaluar el cambio.",
    objective: "Preparar un formato preliminar de solicitud de cambio sin aprobar ni rechazar la solicitud.",
    availableData: [
      "Descripción preliminar del cambio solicitado",
      "Alcance actual resumido",
      "Restricciones de plazo y presupuesto declaradas",
      "Interesados principales del proyecto"
    ],
    sensitiveInformation: [
      "Cláusulas contractuales confidenciales",
      "Datos personales",
      "Información financiera detallada no autorizada",
      "Credenciales o accesos"
    ],
    conditions: [
      "No aprobar el cambio",
      "No inventar impactos cuantitativos",
      "No comprometer fechas",
      "Indicar análisis técnico, contractual y financiero pendientes"
    ],
    validator: "Gerente de proyecto, sponsor y área contractual",
    product: "Formato preliminar de solicitud de cambio",
    centralRisk: "Aprobar el cambio sin análisis técnico, contractual y financiero"
  },
  {
    sector: "Administración y gestión de proyectos",
    title: "Lecciones aprendidas",
    level: "Básico",
    situation: "Al finalizar una fase de un proyecto ficticio, el equipo recopila hechos positivos, dificultades y recomendaciones. Debe organizarlos sin señalar personas.",
    objective: "Consolidar un registro de lecciones aprendidas accionable y verificable.",
    availableData: [
      "Notas de cierre de fase",
      "Tres prácticas que funcionaron",
      "Cuatro dificultades reportadas",
      "Recomendaciones preliminares del equipo"
    ],
    sensitiveInformation: [
      "Nombres de personas para señalar culpas",
      "Datos personales",
      "Información confidencial del cliente",
      "Detalles contractuales no autorizados"
    ],
    conditions: [
      "No señalar personas",
      "No convertir percepciones en conclusiones generales",
      "Separar hechos de opiniones",
      "Marcar recomendaciones como propuestas"
    ],
    validator: "Gerente de proyecto y oficina de proyectos",
    product: "Registro de lecciones aprendidas",
    centralRisk: "Convertir percepciones individuales en conclusiones generales"
  }
];

let assignedChallenge = null;
let timerId = null;
let remainingSeconds = 15 * 60;

const $ = id => document.getElementById(id);

function hashString(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(array, seed) {
  const result = [...array];
  let x = seed || 123456789;
  const random = () => {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    return ((x >>> 0) % 100000) / 100000;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getSelectedFilter() {
  const value = $("sectorFilter").value;
  return SECTOR_FILTERS.find(item => item.value === value) || SECTOR_FILTERS[0];
}

function buildBalancedPool(seed) {
  const bySector = {};
  challenges.forEach(challenge => {
    if (!bySector[challenge.sector]) bySector[challenge.sector] = [];
    bySector[challenge.sector].push(challenge);
  });

  const sectors = seededShuffle(Object.keys(bySector), seed);
  const queues = sectors.map(sector => seededShuffle(bySector[sector], seed ^ hashString(sector)));
  const pool = [];
  let remaining = true;

  while (remaining) {
    remaining = false;
    queues.forEach(queue => {
      if (queue.length) {
        pool.push(queue.shift());
        remaining = true;
      }
    });
  }

  return pool;
}

function selectChallenge(team, code, filter) {
  const seed = hashString(`${code}::${filter.value}`);

  if (filter.value === "all") {
    const pool = buildBalancedPool(seed);
    return pool[(team - 1) % pool.length];
  }

  const filtered = challenges.filter(item => item.sector === filter.sector);
  if (!filtered.length) return null;

  const shuffled = seededShuffle(filtered, seed);
  return shuffled[(team - 1) % shuffled.length];
}

function fillList(elementId, items) {
  const list = $(elementId);
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

const HINT_MAX = 220;

const GENERIC_EXAMPLES = {
  expectedResult:
    "Ejemplo genérico (no es la respuesta del caso): una tabla de 4 columnas —hallazgo, evidencia, impacto y pregunta— dirigida a la jefatura, sin inventar cifras ni decisiones finales.",
  requiredData:
    "Ejemplo genérico: cantidades agregadas del periodo, categorías ya definidas, estados declarados y criterios internos del caso ficticio. Eviten datos personales o reales.",
  restrictedData:
    "Ejemplo genérico: nombres reales, identificaciones, credenciales, datos clínicos, salarios, contratos confidenciales o cualquier dato que permita reidentificar personas.",
  validation:
    "Ejemplo genérico: el coordinador del área contrastará la salida con el registro interno y la aprobará solo si hechos, supuestos y recomendaciones quedan claramente separados."
};

const INSUFFICIENT_ANSWERS = new Set([
  "no se", "no sé", "nose", "ninguno", "ninguna", "na", "n/a", "n.a", "ns/nc",
  "no aplica", "nada", "ok", "okay", "si", "sí", "nop", "no", "xd", "...",
  "cualquier cosa", "lo que sea", "da igual"
]);

const ANATOMY_PARTS = [
  { key: "role", id: "partRole", hintId: "hintRole", countId: "countRole", label: "ROL" },
  { key: "task", id: "partTask", hintId: "hintTask", countId: "countTask", label: "TAREA" },
  { key: "context", id: "partContext", hintId: "hintContext", countId: "countContext", label: "CONTEXTO" },
  { key: "criteria", id: "partCriteria", hintId: "hintCriteria", countId: "countCriteria", label: "CRITERIOS" },
  { key: "format", id: "partFormat", hintId: "hintFormat", countId: "countFormat", label: "FORMATO" },
  { key: "verification", id: "partVerification", hintId: "hintVerification", countId: "countVerification", label: "VERIFICACIÓN" }
];

const ANATOMY_ORIENTATIONS = {
  role: "Ejemplo genérico: Actúa como analista de gestión de proyectos.",
  task: "Ejemplo genérico: Organiza la información y genera una matriz de seguimiento.",
  context: "Ejemplo genérico: El equipo necesita presentar un informe semanal a la gerencia usando datos ficticios.",
  criteria: "Ejemplo genérico: No inventes datos, no uses información sensible y señala los vacíos.",
  format: "Ejemplo genérico: Entrega una tabla y un resumen ejecutivo de máximo 120 palabras.",
  verification: "Ejemplo genérico: Al final, enumera supuestos, datos faltantes y riesgos de usar la respuesta sin revisar."
};

const ANATOMY_HINTS = {
  role: "Seleccionen un perfil relacionado con la tarea, por ejemplo: analista, coordinador, auditor, profesional de calidad, gestor de proyectos o asistente técnico.",
  task: "Describan una acción concreta: organizar, comparar, resumir, clasificar, identificar, proponer o revisar.",
  context: "Resuman el objetivo, la audiencia, la situación y los datos permitidos. Usen un caso distinto al del Ejercicio 1.",
  criteria: "Indiquen qué no debe inventar, qué debe excluir, qué nivel de detalle usar y qué riesgos controlar.",
  format: "Definan si requieren tabla, matriz, correo, checklist, resumen, lista o combinación de formatos.",
  verification: "Pidan que enumere supuestos, información faltante, preguntas abiertas y puntos que requieren revisión humana."
};

const REFLECTION_FIELDS = [
  { id: "reflectResult", countId: "countReflectResult" },
  { id: "reflectProblem", countId: "countReflectProblem" },
  { id: "reflectChange", countId: "countReflectChange" }
];

const SKILL_PARTS = [
  { key: "name", id: "skillName", countId: "countSkillName", label: "NOMBRE" },
  { key: "purpose", id: "skillPurpose", countId: "countSkillPurpose", label: "PROPÓSITO" },
  { key: "inputs", id: "skillInputs", countId: "countSkillInputs", label: "ENTRADAS" },
  { key: "instructions", id: "skillInstructions", countId: "countSkillInstructions", label: "INSTRUCCIONES" },
  { key: "restrictions", id: "skillRestrictions", countId: "countSkillRestrictions", label: "RESTRICCIONES" },
  { key: "output", id: "skillOutput", countId: "countSkillOutput", label: "SALIDA" },
  { key: "validation", id: "skillValidation", countId: "countSkillValidation", label: "VALIDACIÓN" }
];

const SKILL_REFLECTION_FIELDS = [
  { id: "skillReflectReuse", countId: "countSkillReflectReuse" },
  { id: "skillReflectChange", countId: "countSkillReflectChange" },
  { id: "skillReflectHuman", countId: "countSkillReflectHuman" }
];

let anatomyBuilt = false;
let skillBuilt = false;
let ex1PromptBuilt = false;

function clipHint(text, max = HINT_MAX) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const cut = Math.max(sliced.lastIndexOf(" "), sliced.lastIndexOf(","), sliced.lastIndexOf(";"));
  return `${(cut > 40 ? sliced.slice(0, cut) : sliced).trim()}…`;
}

function inferDeliverableCue(product) {
  const p = String(product || "").toLowerCase();
  if (/tabla|tablero/.test(p)) return "tabla o tablero";
  if (/matriz/.test(p)) return "matriz";
  if (/informe|resumen/.test(p)) return "informe o resumen";
  if (/checklist|lista|registro/.test(p)) return "checklist o lista";
  if (/correo|guion|mensaje|comunicación|comunicacion/.test(p)) return "texto, guion o mensaje";
  if (/plan|agenda|calendario|cronograma/.test(p)) return "plan o cronograma";
  if (/plantilla|formato|esquema|estructura|guía|guia/.test(p)) return "plantilla o estructura";
  return "entregable estructurado";
}

function summarizeDataKinds(items) {
  const text = (items || []).join(" ").toLowerCase();
  const kinds = [];
  if (/ticket|solicitud|queja|contacto|registro|unidad|sku|ítem|item|actividad|orden/.test(text)) kinds.push("registros o cantidades");
  if (/%|promedio|tiempo|día|dias|hora|minuto|tasa|volumen|meta|porcentaje/.test(text)) kinds.push("cifras o tiempos");
  if (/categor|especialidad|rubro|motivo|tipo|dimensi|frente|línea|linea|zona/.test(text)) kinds.push("categorías");
  if (/estado|criterio|frecuencia|dependenc|canal|formato|tono/.test(text)) kinds.push("estados o criterios");
  if (/fecha|semana|mes|trimestre|jornada|periodo|período/.test(text)) kinds.push("fechas o periodos");
  if (!kinds.length) kinds.push("datos agregados o ficticios del caso");
  return kinds.slice(0, 3).join(", ");
}

function buildHints(challenge) {
  const cue = inferDeliverableCue(challenge.product);
  const dataKinds = summarizeDataKinds(challenge.availableData);

  return {
    expectedResult: clipHint(
      `Definan el entregable como ${cue}. Partan del objetivo y del producto requerido: qué debe contener, con qué secciones y para qué audiencia. No redacten aún el contenido final.`
    ),
    requiredData: clipHint(
      `Revisen la información disponible del reto (${dataKinds}). Indiquen qué datos usaría la IA para producir el entregable y cuáles faltan por confirmar.`
    ),
    restrictedData: clipHint(
      `Identifiquen datos personales, clínicos, financieros, contractuales o confidenciales que deban excluirse o reemplazarse por ficticios. Consideren el riesgo central al decidir qué no pegar.`
    ),
    validation: clipHint(
      `Indiquen quién revisa la salida, con qué documento o fuente se contrastará y qué criterios aprueban el producto antes de usarlo. Incluyan condiciones de seguridad del caso.`
    )
  };
}

function getHints(challenge) {
  const generated = buildHints(challenge);
  const custom = challenge.hints || {};
  return {
    expectedResult: clipHint(custom.expectedResult || generated.expectedResult),
    requiredData: clipHint(custom.requiredData || generated.requiredData),
    restrictedData: clipHint(custom.restrictedData || generated.restrictedData),
    validation: clipHint(custom.validation || generated.validation)
  };
}

function buildAnatomyHints() {
  return {
    role: clipHint(ANATOMY_HINTS.role),
    task: clipHint(ANATOMY_HINTS.task),
    context: clipHint(ANATOMY_HINTS.context),
    criteria: clipHint(ANATOMY_HINTS.criteria),
    format: clipHint(ANATOMY_HINTS.format),
    verification: clipHint(ANATOMY_HINTS.verification)
  };
}

function ensureChallengeHints() {
  challenges.forEach(challenge => {
    challenge.hints = getHints(challenge);
  });
}

ensureChallengeHints();

function applyHintsToWorksheet() {
  if (!assignedChallenge) return;
  const hints = getHints(assignedChallenge);

  $("hintQ1").textContent = hints.expectedResult;
  $("hintQ2").textContent = hints.requiredData;
  $("hintQ3").textContent = hints.restrictedData;
  $("hintQ4").textContent = hints.validation;

  $("q1").placeholder = "Escriban el entregable esperado: formato, contenido clave y audiencia.";
  $("q2").placeholder = "Escriban qué datos del caso usaría la IA y qué falta confirmar.";
  $("q3").placeholder = "Escriban qué información sensible o restringida no debe ingresarse.";
  $("q4").placeholder = "Escriban quién valida, con qué se contrasta y con qué criterios.";

  ["exampleQ1", "exampleQ2", "exampleQ3", "exampleQ4"].forEach(id => {
    $(id).classList.add("hidden");
    $(id).textContent = "";
  });
  document.querySelectorAll("#worksheet .example-btn").forEach(btn => {
    btn.textContent = "Ver ejemplo";
    btn.setAttribute("aria-expanded", "false");
  });
}

function applyAnatomyHints() {
  const hints = buildAnatomyHints();
  $("hintRole").textContent = hints.role;
  $("hintTask").textContent = hints.task;
  $("hintContext").textContent = hints.context;
  $("hintCriteria").textContent = hints.criteria;
  $("hintFormat").textContent = hints.format;
  $("hintVerification").textContent = hints.verification;
}

function renderChallenge(team) {
  $("challengeSector").textContent = assignedChallenge.sector;
  $("challengeTitle").textContent = `${assignedChallenge.title} · Equipo ${team}`;
  $("challengeLevel").textContent = assignedChallenge.level;
  $("challengeSituation").textContent = assignedChallenge.situation;
  $("challengeObjective").textContent = assignedChallenge.objective;
  fillList("challengeAvailableData", assignedChallenge.availableData);
  fillList("challengeSensitive", assignedChallenge.sensitiveInformation);
  fillList("challengeConditions", assignedChallenge.conditions);
  $("challengeValidator").textContent = assignedChallenge.validator;
  $("challengeProduct").textContent = assignedChallenge.product;
  $("challengeRisk").textContent = assignedChallenge.centralRisk;
  applyHintsToWorksheet();
}

function normalizeAnswer(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,;:!¿?¡"'`´]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isWeakPhrase(normalized) {
  if (!normalized) return true;
  if (INSUFFICIENT_ANSWERS.has(normalized)) return true;
  return /^(no se|ninguno|ninguna|no aplica|n\/?a|na|nada|ok|si|cualquier cosa|lo que sea|da igual)(\s+(no se|ninguno|ninguna|no aplica|n\/?a|na|nada|ok|si|cualquier cosa|lo que sea|da igual))*$/.test(normalized);
}

function isSufficientAnswer(text, minLength = 25) {
  const raw = String(text || "").trim();
  if (raw.length < minLength) return false;
  return !isWeakPhrase(normalizeAnswer(raw));
}

function questionsComplete() {
  return ["q1", "q2", "q3", "q4"].every(id => isSufficientAnswer($(id).value, 25));
}

function anatomyPartsComplete() {
  return ANATOMY_PARTS.every(part => isSufficientAnswer($(part.id).value, 20));
}

function updateCharCount(textareaId, countId, max) {
  const length = $(textareaId).value.length;
  $(countId).textContent = max ? `${length} / ${max}` : `${length} caracteres`;
}

function updateAllCharCounts() {
  ANATOMY_PARTS.forEach(part => updateCharCount(part.id, part.countId));
  REFLECTION_FIELDS.forEach(field => updateCharCount(field.id, field.countId, 500));
  SKILL_PARTS.forEach(part => updateCharCount(part.id, part.countId));
  SKILL_REFLECTION_FIELDS.forEach(field => updateCharCount(field.id, field.countId, 500));
}

function updateAnalysisStatus() {
  const status = $("analysisStatus");
  if (!assignedChallenge) {
    status.textContent = "";
    return;
  }
  if (questionsComplete()) {
    status.textContent = "Análisis completo. Ya pueden generar el prompt del caso.";
    status.style.color = "var(--success)";
    return;
  }
  status.style.color = "var(--orange)";
  status.textContent = "Completen los cuatro análisis del reto asignado.";
}

function clearEx1Prompt() {
  ex1PromptBuilt = false;
  $("promptText").value = "";
  updateEx1PromptButtons();
}

function updateEx1PromptButtons() {
  const ready = Boolean(assignedChallenge) && questionsComplete();
  $("generatePromptBtn").disabled = !ready;
  $("generatePromptBtn").title = ready
    ? "Generar el prompt del caso con el análisis del equipo"
    : "Completen los cuatro análisis antes de construir el prompt.";
  $("copyPromptBtn").disabled = !ex1PromptBuilt;
  $("downloadEx1PromptBtn").disabled = !ex1PromptBuilt;
}

function generatePrompt() {
  if (!assignedChallenge) {
    showToast("Primero asignen un reto.");
    return;
  }
  if (!questionsComplete()) {
    showToast("Completen los cuatro análisis antes de construir el prompt.");
    updateEx1PromptButtons();
    return;
  }

  const q1 = $("q1").value.trim();
  const q2 = $("q2").value.trim();
  const q3 = $("q3").value.trim();
  const q4 = $("q4").value.trim();

  $("promptText").value =
`Actúa como asistente profesional del sector ${assignedChallenge.sector}.

TAREA
Apóyame con el siguiente caso ficticio: ${assignedChallenge.title}.

CONTEXTO
${assignedChallenge.situation}

OBJETIVO
${assignedChallenge.objective}

RESULTADO ESPERADO
${q1}

DATOS PERMITIDOS
${q2}

RESTRICCIONES
- No uses ni solicites esta información: ${q3}
- Trabaja únicamente con datos ficticios, públicos o anonimizados.
- No inventes datos, cifras, responsables, fechas, normas, fuentes ni decisiones.
- Cuando falte información, escribe “pendiente por confirmar”.
- Diferencia claramente hechos, supuestos y recomendaciones.
- No tomes decisiones médicas, financieras, jurídicas, contractuales o técnicas en nombre del equipo.
- La salida requiere validación humana antes de usarse.

FORMATO DE SALIDA
Entrega el resultado de forma clara y agrega al final:
1. Supuestos identificados.
2. Información faltante.
3. Riesgos de usar la respuesta sin revisión.
4. Preguntas que el equipo debe resolver.

VERIFICACIÓN HUMANA
La salida será validada así: ${q4}

Producto requerido del caso: ${assignedChallenge.product}
Riesgo central a controlar: ${assignedChallenge.centralRisk}

Antes de responder, formula hasta cinco preguntas si necesitas información esencial.`;

  ex1PromptBuilt = true;
  updateEx1PromptButtons();
  $("promptText").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Prompt del Ejercicio 1 generado.");
}

function downloadEx1Prompt() {
  if (!ex1PromptBuilt || !$("promptText").value.trim()) {
    showToast("Primero generen el prompt del caso.");
    return;
  }
  const content = `${buildCaseText()}

===== ANÁLISIS =====
1. Resultado esperado: ${$("q1").value.trim()}
2. Datos permitidos: ${$("q2").value.trim()}
3. Información restringida: ${$("q3").value.trim()}
4. Validación humana: ${$("q4").value.trim()}

===== PROMPT DEL CASO =====
${$("promptText").value.trim()}
`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `equipo-${$("teamNumber").value}-ejercicio1-prompt.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function updateAnatomyStatus() {
  const status = $("anatomyStatus");
  if (anatomyPartsComplete()) {
    status.textContent = "";
    return;
  }
  status.textContent = "Completen las seis partes del prompt (mínimo 20 caracteres cada una).";
}

function showLabSections(visible) {
  ["challengeSection", "worksheet", "anatomySection", "skillSection", "finalCard"].forEach(id => {
    if (visible) $(id).classList.remove("hidden");
    else $(id).classList.add("hidden");
  });
}

function updateAnatomyButtons() {
  const partsReady = anatomyPartsComplete();
  $("buildAnatomyBtn").disabled = !partsReady;
  $("buildAnatomyBtn").title = partsReady
    ? "Unir las seis partes en un prompt completo"
    : "Completen las seis partes del prompt.";
  $("copyAnatomyBtn").disabled = !anatomyBuilt;
  $("editAnatomyBtn").disabled = !anatomyBuilt;
  $("downloadAnatomyBtn").disabled = !anatomyBuilt;
  updateAnatomyStatus();
}

function skillPartsComplete() {
  return SKILL_PARTS.every(part => isSufficientAnswer($(part.id).value, 20));
}

function updateSkillStatus() {
  const status = $("skillStatus");
  if (skillPartsComplete()) {
    status.textContent = "";
    return;
  }
  status.textContent = "Completen los siete campos de la skill (mínimo 20 caracteres cada uno).";
}

function updateSkillButtons() {
  const ready = skillPartsComplete();
  $("buildSkillBtn").disabled = !ready;
  $("buildSkillBtn").title = ready
    ? "Generar plantilla y prompt reutilizable"
    : "Completen los siete campos de la skill.";
  $("copySkillTemplateBtn").disabled = !skillBuilt;
  $("copySkillPromptBtn").disabled = !skillBuilt;
  $("downloadSkillBtn").disabled = !skillBuilt;
  $("editSkillBtn").disabled = !skillBuilt;
  updateSkillStatus();
}

function updateExerciseFlow() {
  updateAnalysisStatus();
  updateEx1PromptButtons();
  updateAnatomyButtons();
  updateSkillButtons();
}

function hideSkillOutput() {
  skillBuilt = false;
  $("skillOutputPanel").classList.add("hidden");
  $("skillTemplate").textContent = "";
  $("skillReusablePrompt").value = "";
  updateSkillButtons();
}

function hideAnatomyOutput() {
  anatomyBuilt = false;
  $("anatomyOutput").classList.add("hidden");
  $("anatomyStructured").textContent = "";
  $("anatomyContinuous").value = "";
  updateAnatomyButtons();
}

function getAnatomyValues() {
  const values = {};
  ANATOMY_PARTS.forEach(part => {
    values[part.key] = $(part.id).value.trim();
  });
  return values;
}

function getSkillValues() {
  const values = {};
  SKILL_PARTS.forEach(part => {
    values[part.key] = $(part.id).value.trim();
  });
  return values;
}

function buildStructuredPrompt(values) {
  return `ROL
${values.role}

TAREA
${values.task}

CONTEXTO
${values.context}

CRITERIOS
${values.criteria}

FORMATO
${values.format}

VERIFICACIÓN
${values.verification}`;
}

function buildContinuousPrompt(values) {
  return `${values.role}

${values.task}

${values.context}

${values.criteria}

${values.format}

${values.verification}`;
}

function buildSkillTemplate(values) {
  return `NOMBRE
${values.name}

PROPÓSITO
${values.purpose}

ENTRADAS
${values.inputs}

INSTRUCCIONES
${values.instructions}

RESTRICCIONES
${values.restrictions}

SALIDA
${values.output}

VALIDACIÓN
${values.validation}`;
}

function buildReusableSkillPrompt(values) {
  return `Actúa como [ROL].

Tu propósito es:
[PROPÓSITO]

Recibirás:
[ENTRADAS]

Sigue estos pasos:
[INSTRUCCIONES]

Respeta estas restricciones:
[RESTRICCIONES]

Entrega el resultado en este formato:
[SALIDA]

Antes de finalizar:
[VALIDACIÓN]

Cuando falte información, pregunta antes de responder.
No inventes datos.
Diferencia hechos, supuestos y recomendaciones.

/* Valores sugeridos de esta skill: ${values.name}
PROPÓSITO: ${values.purpose}
ENTRADAS: ${values.inputs}
INSTRUCCIONES: ${values.instructions}
RESTRICCIONES: ${values.restrictions}
SALIDA: ${values.output}
VALIDACIÓN: ${values.validation}
*/`;
}

function buildAnatomyPrompt() {
  if (!anatomyPartsComplete()) {
    showToast("Completen las seis partes del prompt.");
    updateAnatomyButtons();
    return;
  }

  const values = getAnatomyValues();
  $("anatomyStructured").textContent = buildStructuredPrompt(values);
  $("anatomyContinuous").value = buildContinuousPrompt(values);
  $("anatomyOutput").classList.remove("hidden");
  anatomyBuilt = true;
  updateAnatomyButtons();
  $("anatomyOutput").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Prompt del Ejercicio 2 construido.");
}

function buildSkill() {
  if (!skillPartsComplete()) {
    showToast("Completen los siete campos de la skill.");
    updateSkillButtons();
    return;
  }

  const values = getSkillValues();
  $("skillTemplate").textContent = buildSkillTemplate(values);
  $("skillReusablePrompt").value = buildReusableSkillPrompt(values);
  $("skillOutputPanel").classList.remove("hidden");
  skillBuilt = true;
  updateSkillButtons();
  $("skillOutputPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Skill del Ejercicio 3 construida.");
}

function editAnatomyComponents() {
  hideAnatomyOutput();
  $("partRole").focus();
  showToast("Pueden editar las seis partes y volver a construir el prompt.");
}

function editSkillComponents() {
  hideSkillOutput();
  $("skillName").focus();
  showToast("Pueden editar la skill y volver a construirla.");
}

function clearSkillExercise(options = {}) {
  const silent = Boolean(options.silent);
  SKILL_PARTS.forEach(part => {
    $(part.id).value = "";
  });
  SKILL_REFLECTION_FIELDS.forEach(field => {
    $(field.id).value = "";
  });
  hideSkillOutput();
  updateAllCharCounts();
  updateSkillButtons();
  if (!silent) showToast("Ejercicio 3 limpiado.");
}

function clearAnatomyExercise(options = {}) {
  const silent = Boolean(options.silent);
  ANATOMY_PARTS.forEach(part => {
    $(part.id).value = "";
  });
  REFLECTION_FIELDS.forEach(field => {
    $(field.id).value = "";
  });
  document.querySelectorAll("#anatomySection .example-panel").forEach(panel => {
    panel.classList.add("hidden");
    panel.textContent = "";
  });
  document.querySelectorAll("#anatomySection .orientation-btn").forEach(btn => {
    btn.textContent = "Ver orientación";
    btn.setAttribute("aria-expanded", "false");
  });
  hideAnatomyOutput();
  updateAllCharCounts();
  updateAnatomyButtons();
  if (!silent) showToast("Ejercicio 2 limpiado.");
}

function resetWorksheet() {
  ["q1", "q2", "q3", "q4"].forEach(id => {
    $(id).value = "";
  });
  clearEx1Prompt();
  clearAnatomyExercise({ silent: true });
  clearSkillExercise({ silent: true });
  updateExerciseFlow();
}

function toggleExample(button) {
  const key = button.getAttribute("data-example");
  const panelId = button.getAttribute("aria-controls");
  const panel = $(panelId);
  if (!panel) return;

  const willShow = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !willShow);
  if (willShow) {
    panel.textContent = GENERIC_EXAMPLES[key] || "";
    button.textContent = "Ocultar ejemplo";
    button.setAttribute("aria-expanded", "true");
  } else {
    panel.textContent = "";
    button.textContent = "Ver ejemplo";
    button.setAttribute("aria-expanded", "false");
  }
}

function toggleOrientation(button) {
  const key = button.getAttribute("data-orientation");
  const panelId = button.getAttribute("aria-controls");
  const panel = $(panelId);
  if (!panel) return;

  const willShow = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !willShow);
  if (willShow) {
    panel.textContent = ANATOMY_ORIENTATIONS[key] || "";
    button.textContent = "Ocultar orientación";
    button.setAttribute("aria-expanded", "true");
  } else {
    panel.textContent = "";
    button.textContent = "Ver orientación";
    button.setAttribute("aria-expanded", "false");
  }
}

function assignChallenge() {
  const team = Number($("teamNumber").value);
  const code = $("sessionCode").value.trim();
  const filter = getSelectedFilter();

  if (!team || !code) {
    showToast("Seleccionen el equipo y escriban el código de sesión.");
    return;
  }

  assignedChallenge = selectChallenge(team, code, filter);
  if (!assignedChallenge) {
    showToast("No hay retos disponibles para el sector seleccionado.");
    return;
  }

  renderChallenge(team);
  resetWorksheet();
  showLabSections(true);
  configureFormLink();
  $("challengeSection").scrollIntoView({ behavior: "smooth", block: "start" });
}

function listAsText(items) {
  return items.map(item => `- ${item}`).join("\n");
}

function buildCaseText() {
  const team = $("teamNumber").value;
  return `Equipo ${team}
Sector: ${assignedChallenge.sector}
Reto: ${assignedChallenge.title}
Nivel: ${assignedChallenge.level}

Situación:
${assignedChallenge.situation}

Objetivo:
${assignedChallenge.objective}

Información disponible:
${listAsText(assignedChallenge.availableData)}

Información sensible:
${listAsText(assignedChallenge.sensitiveInformation)}

Condiciones:
${listAsText(assignedChallenge.conditions)}

Responsable de validación:
${assignedChallenge.validator}

Producto requerido:
${assignedChallenge.product}

Riesgo central:
${assignedChallenge.centralRisk}`;
}

function buildSubmissionText() {
  const values = getAnatomyValues();
  const continuous = $("anatomyContinuous").value.trim() || buildContinuousPrompt(values);
  const skill = getSkillValues();
  const skillTemplate = $("skillTemplate").textContent.trim() || buildSkillTemplate(skill);
  const reusable = $("skillReusablePrompt").value.trim() || (skillBuilt ? buildReusableSkillPrompt(skill) : "[Pendiente]");
  const team = $("teamNumber").value;

  return `Equipo ${team}

NOTA: Los ejercicios 1, 2 y 3 son independientes.
El caso asignado aplica únicamente al Ejercicio 1.

===== EJERCICIO 1 · CASO ASIGNADO =====
${assignedChallenge ? buildCaseText() : "[Sin caso asignado]"}

===== EJERCICIO 1 · ANÁLISIS PREVIO =====
1. Resultado esperado:
${$("q1").value.trim() || "[Pendiente]"}

2. Datos permitidos:
${$("q2").value.trim() || "[Pendiente]"}

3. Información que NO debe ingresarse:
${$("q3").value.trim() || "[Pendiente]"}

4. Validación humana:
${$("q4").value.trim() || "[Pendiente]"}

===== EJERCICIO 1 · PROMPT DEL CASO =====
${ex1PromptBuilt ? $("promptText").value.trim() : "[Pendiente]"}

===== EJERCICIO 2 · ANATOMÍA DEL PROMPT (caso distinto) =====
ROL:
${values.role || "[Pendiente]"}

TAREA:
${values.task || "[Pendiente]"}

CONTEXTO:
${values.context || "[Pendiente]"}

CRITERIOS:
${values.criteria || "[Pendiente]"}

FORMATO:
${values.format || "[Pendiente]"}

VERIFICACIÓN:
${values.verification || "[Pendiente]"}

PROMPT TÉCNICO:
${anatomyBuilt ? continuous : "[Pendiente]"}

REFLEXIÓN EJERCICIO 2:
1. Respuesta de ChatGPT: ${$("reflectResult").value.trim() || "[Pendiente]"}
2. Debilidad: ${$("reflectProblem").value.trim() || "[Pendiente]"}
3. Mejora del prompt: ${$("reflectChange").value.trim() || "[Pendiente]"}

===== EJERCICIO 3 · SKILL REUTILIZABLE (independiente) =====
${skillBuilt ? skillTemplate : "[Pendiente]"}

PROMPT REUTILIZABLE:
${reusable}

REFLEXIÓN FINAL:
1. Reutilización: ${$("skillReflectReuse").value.trim() || "[Pendiente]"}
2. Datos variables: ${$("skillReflectChange").value.trim() || "[Pendiente]"}
3. Revisión humana: ${$("skillReflectHuman").value.trim() || "[Pendiente]"}`;
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast(message);
  }
}

function downloadSubmission() {
  if (!assignedChallenge) return;
  const blob = new Blob([buildSubmissionText()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `equipo-${$("teamNumber").value}-reto-ia.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadAnatomyPrompt() {
  if (!anatomyBuilt) {
    showToast("Primero construyan el prompt completo.");
    return;
  }
  const values = getAnatomyValues();
  const content = `Equipo ${$("teamNumber").value}
Ejercicio 2 · Anatomía de un prompt técnico
(Independiente del caso del Ejercicio 1)

${buildStructuredPrompt(values)}

PROMPT CONTINUO:
${$("anatomyContinuous").value.trim()}
`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `equipo-${$("teamNumber").value}-ejercicio2-prompt.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadSkill() {
  if (!skillBuilt) {
    showToast("Primero construyan la skill.");
    return;
  }
  const values = getSkillValues();
  const content = `Equipo ${$("teamNumber").value}
Ejercicio 3 · Skill reutilizable
(Independiente del caso y del Ejercicio 2)

===== SKILL =====
${buildSkillTemplate(values)}

===== PROMPT REUTILIZABLE =====
${$("skillReusablePrompt").value.trim()}

===== REFLEXIÓN FINAL =====
1. Reutilización: ${$("skillReflectReuse").value.trim() || "[Pendiente]"}
2. Datos variables: ${$("skillReflectChange").value.trim() || "[Pendiente]"}
3. Revisión humana: ${$("skillReflectHuman").value.trim() || "[Pendiente]"}
`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `equipo-${$("teamNumber").value}-ejercicio3-skill.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function updateTimerDisplay() {
  const m = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const s = String(remainingSeconds % 60).padStart(2, "0");
  $("timer").textContent = `${m}:${s}`;
}

function startTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    $("startTimerBtn").textContent = "Reanudar temporizador";
    return;
  }
  if (remainingSeconds <= 0) remainingSeconds = 15 * 60;
  $("startTimerBtn").textContent = "Pausar temporizador";
  timerId = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      timerId = null;
      $("startTimerBtn").textContent = "Reiniciar temporizador";
      showToast("Tiempo finalizado. Consoliden el entregable.");
    }
  }, 1000);
}

function configureFormLink() {
  const link = $("formLink");
  if (CONFIG.formUrl) {
    link.href = CONFIG.formUrl;
    link.style.pointerEvents = "auto";
    link.style.opacity = "1";
    $("formHint").textContent = "Registren una sola entrega por equipo.";
  } else {
    link.href = "#";
    link.style.pointerEvents = "none";
    link.style.opacity = ".55";
  }
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

$("assignBtn").addEventListener("click", assignChallenge);
$("copyCaseBtn").addEventListener("click", () => {
  if (!assignedChallenge) return;
  copyText(buildCaseText(), "Caso copiado.");
});
$("generatePromptBtn").addEventListener("click", generatePrompt);
$("copyPromptBtn").addEventListener("click", () => {
  if (!ex1PromptBuilt || !$("promptText").value.trim()) {
    showToast("Primero generen el prompt del caso.");
    return;
  }
  copyText($("promptText").value, "Prompt del Ejercicio 1 copiado.");
});
$("downloadEx1PromptBtn").addEventListener("click", downloadEx1Prompt);

$("buildAnatomyBtn").addEventListener("click", buildAnatomyPrompt);
$("copyAnatomyBtn").addEventListener("click", () => {
  if (!anatomyBuilt) {
    showToast("Primero construyan el prompt completo.");
    return;
  }
  copyText($("anatomyContinuous").value, "Prompt copiado.");
});
$("editAnatomyBtn").addEventListener("click", editAnatomyComponents);
$("downloadAnatomyBtn").addEventListener("click", downloadAnatomyPrompt);
$("clearAnatomyBtn").addEventListener("click", clearAnatomyExercise);

$("buildSkillBtn").addEventListener("click", buildSkill);
$("copySkillTemplateBtn").addEventListener("click", () => {
  if (!skillBuilt) {
    showToast("Primero construyan la skill.");
    return;
  }
  copyText($("skillTemplate").textContent, "Plantilla copiada.");
});
$("copySkillPromptBtn").addEventListener("click", () => {
  if (!skillBuilt) {
    showToast("Primero construyan la skill.");
    return;
  }
  copyText($("skillReusablePrompt").value, "Prompt reutilizable copiado.");
});
$("downloadSkillBtn").addEventListener("click", downloadSkill);
$("editSkillBtn").addEventListener("click", editSkillComponents);
$("clearSkillBtn").addEventListener("click", clearSkillExercise);

$("copySubmissionBtn").addEventListener("click", () => {
  if (!assignedChallenge) return;
  copyText(buildSubmissionText(), "Entregable copiado.");
});
$("downloadBtn").addEventListener("click", downloadSubmission);
$("startTimerBtn").addEventListener("click", startTimer);

["q1", "q2", "q3", "q4"].forEach(id => {
  $(id).addEventListener("input", () => {
    if (ex1PromptBuilt) clearEx1Prompt();
    updateExerciseFlow();
  });
});

ANATOMY_PARTS.forEach(part => {
  $(part.id).addEventListener("input", () => {
    updateCharCount(part.id, part.countId);
    if (anatomyBuilt) hideAnatomyOutput();
    else updateAnatomyButtons();
  });
});

SKILL_PARTS.forEach(part => {
  $(part.id).addEventListener("input", () => {
    updateCharCount(part.id, part.countId);
    if (skillBuilt) hideSkillOutput();
    else updateSkillButtons();
  });
});

REFLECTION_FIELDS.forEach(field => {
  $(field.id).addEventListener("input", () => updateCharCount(field.id, field.countId, 500));
});

SKILL_REFLECTION_FIELDS.forEach(field => {
  $(field.id).addEventListener("input", () => updateCharCount(field.id, field.countId, 500));
});

document.querySelectorAll("#worksheet .example-btn").forEach(btn => {
  btn.addEventListener("click", () => toggleExample(btn));
});
document.querySelectorAll(".orientation-btn").forEach(btn => {
  btn.addEventListener("click", () => toggleOrientation(btn));
});

configureFormLink();
updateTimerDisplay();
updateAllCharCounts();
updateExerciseFlow();
applyAnatomyHints();
