export const SITE_NAME = "Amethy Consulting"

export const CONTACT = {
  name: "Amethy Consulting",
  tagline: "Gestion empresarial de consultoria organizativa",
  email: "info@amethyconsulting.com",
  whatsappUrl:
    "https://wa.me/5491100000000?text=Hola!%20Quisiera%20consultar%20sobre%20sus%20servicios",
  linkedin: "amethy-consulting",
  linkedinUrl: "https://www.linkedin.com/company/amethy-consulting/about/",
}

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Sobre Nosotros", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
]

export const SERVICES = [
  {
    slug: "administrativos",
    title: "Gestion Administrativa",
    icon: "ClipboardList" as const,
    shortDescription:
      "Organizamos y optimizamos los procesos administrativos de tu empresa para que operes con eficiencia y control total.",
    longDescription:
      "Nos encargamos de estructurar y mantener al dia toda la gestion administrativa de tu empresa. Desde la organizacion documental hasta la implementacion de procesos internos, trabajamos para que cada area opere de manera fluida y ordenada.",
    bullets: [
      "Organizacion y optimizacion de procesos internos",
      "Gestion documental y archivo digital",
      "Control de cuentas por cobrar y por pagar",
      "Facturacion y seguimiento de cobranzas",
      "Coordinacion con proveedores y bancos",
      "Reportes de gestion para la toma de decisiones",
    ],
  },
  {
    slug: "fiscales",
    title: "Asesoramiento Fiscal",
    icon: "Receipt" as const,
    shortDescription:
      "Planificacion y cumplimiento impositivo integral para personas fisicas y juridicas.",
    longDescription:
      "Brindamos asesoramiento fiscal estrategico, encuadre tributario y liquidacion de impuestos. Te acompanamos para que cumplas con todas tus obligaciones de manera eficiente y aprovechando los beneficios que la normativa permite.",
    bullets: [
      "Planificacion fiscal y encuadre tributario",
      "Liquidacion de impuestos nacionales y provinciales",
      "Inscripciones y tramites ante AFIP y organismos provinciales",
      "Confeccion de moratorias y planes de pago",
      "Regimenes de retencion y percepcion",
      "Asistencia ante inspecciones y requerimientos fiscales",
      "Monotributo: inscripcion, recategorizacion y bajas",
    ],
  },
  {
    slug: "recursos-humanos",
    title: "Recursos Humanos",
    icon: "Users" as const,
    shortDescription:
      "Gestion integral de empleados, liquidacion de haberes y cumplimiento laboral para tu equipo de trabajo.",
    longDescription:
      "Gestionamos todo lo relacionado con la administracion de tu personal: desde la liquidacion de sueldos y cargas sociales hasta el asesoramiento en normativa laboral vigente, para que te enfoques en el crecimiento de tu equipo.",
    bullets: [
      "Liquidacion de sueldos, jornales y cargas sociales",
      "Altas, bajas y modificaciones ante AFIP",
      "Asesoramiento en convenios colectivos de trabajo",
      "Gestion de licencias y vacaciones",
      "Asistencia ante inspecciones laborales",
      "Elaboracion de contratos y documentacion laboral",
    ],
  },
  {
    slug: "consultoria",
    title: "Consultoria Organizativa",
    icon: "Target" as const,
    shortDescription:
      "Diagnostico, estrategia y acompanamiento para potenciar la estructura y los resultados de tu organizacion.",
    longDescription:
      "Analizamos la estructura de tu empresa, identificamos oportunidades de mejora y disenamos un plan a medida para que alcances tus objetivos de negocio. Te acompanamos en cada etapa del proceso de transformacion.",
    bullets: [
      "Diagnostico organizacional integral",
      "Disenio de estructura y procesos",
      "Definicion de indicadores de gestion (KPIs)",
      "Acompanamiento en procesos de cambio",
      "Optimizacion de recursos y reduccion de costos",
      "Planificacion estrategica y definicion de objetivos",
    ],
  },
]

export const STATS = [
  { value: 217, suffix: "+", label: "Clientes asesorados" },
  { value: 12, suffix: "", label: "Anios de experiencia" },
  { value: 98.4, suffix: "%", label: "Tasa de retencion" },
  { value: 24, suffix: "hs", label: "Tiempo de respuesta" },
]

export const TESTIMONIALS = [
  {
    name: "Marcela Irigoyen",
    role: "Directora de operaciones - Capital Federal",
    quote:
      "Desde que trabajamos con Amethy, la administracion de nuestra empresa cambio por completo. Son extremadamente prolijos y siempre anticipan los vencimientos. Nos dieron una tranquilidad que no teniamos.",
  },
  {
    name: "Federico Larregui",
    role: "Fundador de startup tecnologica - Palermo",
    quote:
      "Arranque mi empresa sin saber nada de impuestos ni cargas sociales. El equipo de Amethy me guio desde cero y hoy manejo todo con claridad. Son rapidos, claros y muy profesionales.",
  },
  {
    name: "Carolina Bianchi",
    role: "Gerente de RRHH - Zona Norte",
    quote:
      "La liquidacion de sueldos y el manejo de nuestro equipo de 45 personas era un caos hasta que llegaron ellos. Ahora todo funciona como relojeria. No los cambio por nada.",
  },
  {
    name: "Diego Montalbetti",
    role: "Empresario gastronomico - Belgrano",
    quote:
      "Tenia tres locales y cada uno con su propio desorden. Amethy nos organizo todo: impuestos, personal, administracion. Hoy puedo enfocarme en cocinar y crecer, no en papeles.",
  },
]
