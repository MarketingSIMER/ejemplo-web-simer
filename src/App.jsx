import React, { useMemo, useState } from "react";

const BLUE = "#1c4285";
const YELLOW = "#ffcf00";

const imageMap = {
  main: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=1600&auto=format&fit=crop",
  urbanismo: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
  tecnico: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1600&auto=format&fit=crop",
  juridico: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop",
  valoracion: "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1600&auto=format&fit=crop",
};

const services = [
  ["Urbanismo", "Estudiamos la viabilidad urbanística y el potencial de desarrollo de solares y activos industriales.", "#urbanismo"],
  ["Asesoramiento técnico", "Evaluamos el estado técnico, funcional y operativo de naves y plataformas logísticas.", "#asesoramiento-tecnico"],
  ["Asesoramiento jurídico", "Acompañamiento legal en operaciones inmobiliarias, contratos, normativa aplicable y due diligence.", "#asesoramiento-juridico"],
  ["Captación y valoración", "Determinamos el valor real de mercado y diseñamos estrategias de comercialización personalizadas.", "#captacion-valoracion"],
  ["Valoración online", "Obtén una primera estimación orientativa del valor de tu nave o solar de forma rápida y sencilla.", "#captacion-valoracion"],
];

const trust = [
  ["Especialización industrial", "Conocemos las necesidades reales de propietarios, empresas e inversores del sector industrial."],
  ["Conocimiento local", "Trabajamos sobre el terreno en zonas industriales clave del Vallès, Berguedà, Alt Urgell y Andorra."],
  ["Red de inversores y empresas", "Conectamos inmuebles con demanda activa, compradores cualificados y operadores industriales."],
  ["Cercanía y acompañamiento", "Explicamos cada paso con claridad y adaptamos la estrategia a cada operación."],
];

const clients = [
  ["Propietarios de naves industriales", "Valoración, comercialización y optimización de activos."],
  ["Empresas", "Búsqueda de espacios adaptados al crecimiento operativo."],
  ["Inversores y fondos", "Análisis de oportunidades y activos con potencial."],
  ["Promotores y propietarios de suelo", "Estudios urbanísticos y viabilidad de desarrollo."],
];

const mainFaqs = [
  ["¿Qué incluye una consultoría industrial?", "Incluye análisis de mercado, valoración, viabilidad urbanística, asesoramiento técnico y acompañamiento estratégico según el tipo de activo."],
  ["¿Qué tipos de activos analiza SIMER?", "Naves industriales, solares industriales, activos de inversión y suelo urbanizable industrial."],
  ["¿Podéis ayudarnos a encontrar una nave adaptada a nuestra actividad?", "Sí. Analizamos las necesidades operativas de cada empresa para localizar espacios preparados para su actividad."],
  ["¿Puedo solicitar una valoración sin compromiso?", "Sí. Puedes solicitar una valoración personalizada o utilizar nuestro sistema de valoración online."],
  ["¿Trabajáis con empresas de cualquier tamaño?", "Sí. Colaboramos tanto con pequeñas empresas industriales como con patrimoniales, operadores logísticos, family offices e inversores."],
  ["¿Qué es una due diligence industrial?", "Es un análisis previo que revisa aspectos técnicos, legales, urbanísticos y comerciales para detectar riesgos antes de una operación."],
];

const urbanismoServices = [
  ["Análisis de viabilidad", "Estudiamos la situación urbanística de activos industriales para determinar su potencial de uso, ampliación o desarrollo.", ["Compatibilidad de usos", "Edificabilidad", "Ocupación", "Alturas permitidas", "Retranqueos", "Normativa aplicable", "Estado urbanístico"]],
  ["Estudio del suelo", "Evaluamos solares y terrenos con potencial industrial.", ["Potencial de desarrollo", "Análisis del entorno", "Accesibilidad", "Situación estratégica", "Riesgos urbanísticos"]],
  ["Asesoramiento para compra de suelo", "Acompañamos a empresas e inversores antes de adquirir un solar industrial para validar su viabilidad y evitar riesgos ocultos.", ["Validación previa de operaciones", "Detección de limitaciones", "Optimización de inversión", "Reducción de incertidumbre"]],
  ["Desarrollo y ampliación", "Analizamos posibilidades de ampliación, transformación o adaptación de naves y plataformas industriales.", ["Incremento de superficie", "Adaptación logística en zonas estratégicas", "Cambios de uso", "Nuevos proyectos industriales"]],
  ["Coordinación con técnicos y ayuntamientos", "Colaboramos con arquitectos, ingenierías y administraciones para facilitar procesos urbanísticos y agilizar operaciones.", ["Arquitectos", "Ingenierías", "Administraciones", "Agilización de procesos"]],
];

const urbanismoMoments = [
  ["Antes de comprar un solar", "Para validar el potencial real del activo."],
  ["Antes de vender una propiedad industrial", "Para maximizar el valor del activo y detectar oportunidades."],
  ["En proyectos de ampliación", "Para conocer limitaciones y capacidad de crecimiento."],
  ["En inversiones industriales o logísticas", "Para reducir riesgos y tomar decisiones con información fiable."],
  ["Cambios de uso", "Para validar compatibilidades y normativa vigente."],
];

const urbanismoFaqs = [
  ["¿Qué es un estudio urbanístico?", "Es un análisis técnico y normativo que permite conocer el potencial y las limitaciones de un activo."],
  ["¿Qué información se analiza?", "Normativa urbanística, edificabilidad, usos permitidos, ocupación, accesos, retranqueos y posibilidades de desarrollo."],
  ["¿Es recomendable antes de comprar un solar?", "Sí. Permite validar si realmente se cumple con las necesidades del proyecto y evita riesgos futuros."],
  ["¿Podéis analizar el potencial de ampliación de una nave industrial?", "Sí. Estudiamos posibilidades de crecimiento, ampliación o reorganización del activo según normativa y características del inmueble."],
  ["¿Podéis ayudarnos a saber si una actividad es compatible con una nave?", "Sí. Analizamos la compatibilidad urbanística de la actividad según el planeamiento y normativa municipal aplicable."],
  ["¿Trabajáis con inversores y promotores?", "Sí. Colaboramos con propietarios, empresas, inversores privados, patrimoniales, fondos y promotores."],
];

const technicalServices = [
  ["Evaluación técnica de naves industriales", "Analizamos el estado general y las características técnicas para detectar posibles limitaciones o mejoras.", ["Estado estructural", "Alturas y distribución", "Accesos y maniobrabilidad", "Muelles de carga", "Oficinas y espacios auxiliares", "Instalaciones técnicas"]],
  ["Análisis funcional y operativo", "Evaluamos si el activo se adapta realmente a las necesidades operativas de la empresa o actividad industrial.", ["Optimización operativa", "Mejor aprovechamiento del espacio", "Detección de ineficiencias", "Evaluación de crecimiento a futuro"]],
  ["Due diligence técnica", "Realizamos análisis técnicos previos a operaciones para reducir riesgos y validar el estado real del inmueble.", ["Revisión técnica general", "Identificación de incidencias", "Riesgos constructivos", "Adecuación normativa", "Potenciales inversiones futuras"]],
  ["Adaptación y mejora de activos", "Ayudamos a propietarios y empresas a detectar mejoras técnicas que aumenten la funcionalidad y valor de sus activos.", ["Adaptaciones logísticas", "Reorganización de espacios", "Mejoras operativas", "Optimización de accesos", "Actualización de instalaciones"]],
  ["Coordinación con técnicos especializados", "Colaboramos con arquitectos, ingenierías y profesionales técnicos para facilitar proyectos industriales y operaciones complejas.", ["Arquitectos", "Ingenierías", "Profesionales técnicos", "Operaciones complejas"]],
];

const technicalMoments = [
  ["Antes de comprar una nave industrial", "Para validar el estado y adecuación real del activo."],
  ["Antes de alquilar un espacio industrial", "Para asegurar compatibilidad operativa y funcional."],
  ["En procesos de ampliación o adaptación", "Para optimizar el activo según nuevas necesidades."],
  ["Antes de vender una propiedad industrial", "Para identificar mejoras que pueden aumentar el valor del activo."],
];

const technicalFaqs = [
  ["¿Qué aspectos técnicos se revisan habitualmente?", "Alturas, estructura, accesos, maniobrabilidad, muelles de carga, instalaciones, distribución interior y capacidad operativa."],
  ["¿Qué es una due diligence técnica?", "Es una revisión técnica previa que analiza el estado real del inmueble y detecta posibles incidencias o riesgos."],
  ["¿Trabajáis con empresas industriales en expansión?", "Sí. Ayudamos a empresas que necesitan adaptar sus instalaciones al crecimiento operativo o logístico."],
  ["¿Trabajáis con arquitectos e ingenierías?", "Sí. Coordinamos proyectos junto a técnicos especializados cuando la operación lo requiere."],
  ["¿Qué ventajas tiene una evaluación técnica antes de vender?", "Permite detectar mejoras que pueden incrementar el valor del inmueble y facilitar su comercialización."],
  ["¿Analizáis activos destinados a inversión?", "Sí. Revisamos aspectos técnicos que pueden afectar a la rentabilidad, comercialización o revalorización del activo."],
  ["¿Qué os diferencia en el asesoramiento técnico industrial?", "Nuestra combinación de conocimiento inmobiliario, visión operativa y experiencia real en el mercado industrial y logístico."],
];

const legalServices = [
  ["Operaciones de compraventa", "Revisamos y coordinamos la documentación necesaria para aportar seguridad jurídica durante la operación.", ["Revisión documental", "Análisis de titularidad", "Situación registral", "Cargas y afecciones", "Coordinación contractual"]],
  ["Contratos de arrendamiento", "Redactamos y revisamos contratos adaptados a operaciones industriales y necesidades de propietarios e inquilinos.", ["Redacción y revisión contractual", "Condiciones económicas", "Garantías", "Duración y prórrogas", "Cláusulas técnicas y operativas"]],
  ["Due Diligence jurídica", "Realizamos revisiones legales previas para detectar riesgos y validar la situación legal del activo.", ["Reducción de riesgos", "Mayor seguridad en inversiones", "Detección de incidencias", "Validación documental"]],
  ["Operaciones de inversión", "Orientamos a fondos e inversores privados en operaciones con enfoque estratégico y legal.", ["Compra de activos industriales", "Sale & Leaseback", "Activos rentabilizados", "Porfolio industrial", "Operaciones logísticas"]],
  ["Coordinación con despachos y especialistas", "Trabajamos junto a abogados especializados, técnicos y asesores externos para ofrecer un acompañamiento integral en operaciones complejas.", ["Despachos especializados", "Técnicos", "Asesores externos", "Operaciones complejas"]],
];

const legalMoments = [
  ["Antes de comprar una nave", "Para revisar cargas, documentación y posibles riesgos ocultos."],
  ["Durante la venta", "Para agilizar documentación y evitar incidencias durante todo el proceso."],
  ["Antes de firmar un contrato de alquiler", "Para asegurar condiciones claras y proteger los intereses de ambas partes."],
  ["En operaciones de inversión", "Para validar la seguridad jurídica del activo y de la operación."],
  ["En operaciones complejas o estratégicas", "Como ampliaciones, cambios de titularidad o estructuras patrimoniales."],
];

const legalFaqs = [
  ["¿Qué incluye el asesoramiento jurídico industrial?", "Incluye revisión documental, análisis registral, contratos, due diligence y acompañamiento legal en operaciones industriales e inmobiliarias."],
  ["¿Qué es una Due Diligence jurídica?", "Es una revisión legal previa que permite detectar riesgos, cargas, incidencias o limitaciones antes de cerrar una operación."],
  ["¿También revisáis contratos de alquiler industrial?", "Sí. Redactamos y revisamos contratos de arrendamiento para proteger los intereses de propietarios e inquilinos."],
  ["¿Qué documentación se revisa habitualmente?", "Titularidad, situación registral, cargas, afecciones, contratos existentes, normativa aplicable y documentación urbanística o técnica relevante."],
  ["¿Podéis coordinaros con abogados externos?", "Sí. Trabajamos junto a despachos especializados y asesores externos cuando la operación lo requiere."],
  ["¿Podéis ayudar en cambios de titularidad o estructuras patrimoniales?", "Sí. Participamos en operaciones relacionadas con reorganización patrimonial y estructuras societarias vinculadas a activos industriales."],
  ["¿Qué os diferencia en el asesoramiento jurídico industrial?", "Nuestro conocimiento del mercado industrial y la capacidad de coordinar la parte legal con la realidad operativa y comercial de cada operación."],
];

const valuationServices = [
  ["Captación de activos industriales", "Ayudamos a propietarios a comercializar sus activos industriales mediante estrategias de captación y posicionamiento adaptadas a cada operación.", ["Estrategia comercial", "Posicionamiento del activo", "Difusión segmentada", "Acceso a red de inversores y empresas", "Gestión comercial especializada"]],
  ["Valoración de naves", "Realizamos valoraciones orientativas y estratégicas teniendo en cuenta mercado, ubicación, tipología y demanda activa.", ["Ubicación", "Estado del activo", "Superficie y características", "Demanda actual", "Potencial de revalorización", "Rentabilidad"]],
  ["Valoración de suelo industrial", "Estudiamos el potencial y valor de solares industriales considerando normativa urbanística, edificabilidad y situación de mercado.", ["Normativa urbanística", "Edificabilidad", "Ubicación", "Potencial de desarrollo", "Situación de mercado"]],
  ["Análisis de rentabilidad e inversión", "Asesoramos a propietarios e inversores sobre el potencial de rentabilidad y oportunidades de optimización de activos industriales.", ["Rentabilidad", "Optimización patrimonial", "Demanda inversora", "Potencial de revalorización"]],
];

const valuationFactors = [
  ["Ubicación y accesos", "La conectividad y proximidad a ejes logísticos influyen directamente en el valor del activo."],
  ["Características técnicas", "Alturas, muelles, instalaciones, estructura, maniobrabilidad y capacidad operativa."],
  ["Estado y funcionalidad", "El estado de conservación y adaptación a diferentes actividades empresariales condicionan la demanda."],
  ["Situación urbanística", "Normativa, edificabilidad y usos permitidos."],
  ["Mercado y demanda activa", "La oferta y demanda real en cada zona industrial."],
  ["Rentabilidad e inversión", "Especialmente relevante en activos alquilados o destinados a inversión."],
];

const valuationProcess = ["Análisis del activo", "Valoración del inmueble", "Estudio de mercado", "Estrategia comercial", "Comercialización y seguimiento"];

const valuationFaqs = [
  ["¿Cómo se calcula el valor de una nave industrial?", "El valor se determina teniendo en cuenta factores como ubicación, características técnicas, estado del inmueble, accesos, demanda activa y situación del mercado."],
  ["¿Puedo solicitar una valoración sin compromiso?", "Sí. Puedes solicitar una valoración orientativa sin compromiso."],
  ["¿También valoráis suelo industrial?", "Sí. Analizamos solares industriales considerando edificabilidad, normativa urbanística, ubicación y potencial de desarrollo."],
  ["¿Trabajáis con activos alquilados?", "Sí. También valoramos activos rentabilizados y operaciones de inversión."],
  ["¿Podéis comercializar activos fuera de mercado?", "Sí. También trabajamos operaciones off market y activos con comercialización discreta."],
];

function runContentSelfTests() {
  const required = [services, trust, clients, mainFaqs, urbanismoServices, technicalServices, legalServices, valuationServices, valuationProcess];
  const hasContent = required.every((item) => Array.isArray(item) && item.length > 0);
  const uniqueServices = new Set(services.map((item) => item[0])).size === services.length;
  const requiredAnchors = ["#urbanismo", "#asesoramiento-tecnico", "#asesoramiento-juridico", "#captacion-valoracion"];
  const hasAnchors = requiredAnchors.every((anchor) => services.some((service) => service[2] === anchor));
  return hasContent && uniqueServices && hasAnchors;
}

function Icon({ symbol = "✓", dark = false }) {
  return (
    <span
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg font-black"
      style={{ backgroundColor: dark ? "rgba(255,255,255,0.12)" : "#1c428510", color: dark ? YELLOW : BLUE }}
      aria-hidden="true"
    >
      {symbol}
    </span>
  );
}

function Logo() {
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1650 749.999995" preserveAspectRatio="xMidYMid meet"><rect x="8.24" y="567.33" width="1623.74" height="16.19" fill="#ffcf00"/><circle cx="249.32" cy="297.33" r="240" fill="#1c4285"/><rect x="74.08" y="187.26" width="113.9" height="201.66" fill="#ffcf00"/><rect x="196.33" y="187.26" width="113.9" height="136.69" fill="#ffcf00"/><rect x="317.73" y="187.26" width="113.9" height="201.66" fill="#ffcf00"/><path d="M197.7 125.88 188.78 265.73 70.88 185.52Z" fill="#1c4285"/><path d="M317.63 125.84 311.97 266.9 188.5 182.9Z" fill="#1c4285"/><path d="M429.21 154.02 440.04 271.6 315.88 187.12Z" fill="#1c4285"/><rect x="410.24" y="155.65" width="30.81" height="87.63" fill="#1c4285"/><path fill="#1c4285" d="M689.77 167.01c-66.5 0-102.61 29.26-102.61 78.29 0 30.39 15.96 54.72 50.92 69.91l77.52 30.78c14.82 6.46 19 14.06 19 24.71 0 18.24-15.58 26.6-41.42 26.6-30.02 0-47.88-10.64-47.88-32.68h-61.94c0 48.26 32.68 80.56 106.4 80.56s106.4-29.64 106.4-77.9c0-31.92-13.68-52.06-43.32-64.6l-83.22-34.2c-14.06-6.84-20.52-15.96-20.52-28.12 0-15.96 14.06-25.46 36.1-25.46 28.88 0 45.6 12.54 45.6 32.68h61.56c0-51.31-36.1-80.57-102.6-80.57Z"/><path fill="#1c4285" d="M838.82 251.98v189.82h52.77V251.98Zm0-75.92v44.04h52.77v-44.04Z"/><path fill="#1c4285" d="M948.39 238.83v202.06h56.18V304.3c0-17.78 10.9-28.29 28.69-28.29 19.4 0 29.09 11.31 29.09 28.29v136.59h56.17V304.3c0-17.78 11.32-28.29 29.1-28.29 19.4 0 29.1 11.31 29.1 28.29v136.59h55.76V304.3c0-41.62-23.84-71.93-69.5-71.93-26.68 0-45.67 10.5-56.58 27.48-11.31-16.98-30.7-27.48-57.38-27.48-24.24 0-42.02 8.89-53.34 23.03l-6.47-16.57Z"/><path fill="#1c4285" d="M1372.53 237.2c-67.32 0-103.76 40.4-103.76 105.34 0 64.95 36.44 105.35 104.55 105.35 55.45 0 89.9-26.54 100.6-68.91h-56.64c-7.13 18.61-21.78 29.7-43.57 29.7-28.9 0-45.54-19.01-49.1-52.28h150.49c.4-4.75.79-8.71.79-13.86 0-64.95-36.04-105.34-103.36-105.34Zm47.52 86.33h-95.04c4.35-30.1 20.59-47.13 47.52-47.13s43.17 17.43 47.52 47.13Z"/><path fill="#1c4285" d="M1510.9 247.14v194.95h54.2V321.22c0-24.96 16.37-38.21 33.92-38.21 14.03 0 22.22 2.73 31.97 7.8V248.7c-9.36-5.07-17.94-7.8-33.53-7.8-16.77 0-31.2 7.41-41.33 21.05l-5.85-14.81Z"/><text x="8" y="687" fill="#1c4285" font-family="Arial, sans-serif" font-size="86" font-weight="700">LA IMMOBILIÀRIA INDUSTRIAL - LA NAU - LA MILLOR - LA MES GRAN</text></svg>`;
  return (
    <div className="flex items-center" aria-label="Simer">
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(logoSvg)}`}
        alt="Simer"
        className="h-10 w-auto object-contain sm:h-11 md:h-12 lg:h-14"
        style={{ display: "block", maxWidth: "190px" }}
      />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Consultoría", "#consultoria"],
    ["Urbanismo", "#urbanismo"],
    ["Técnico", "#asesoramiento-tecnico"],
    ["Jurídico", "#asesoramiento-juridico"],
    ["Valoración", "#captacion-valoracion"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-[#1c4285]">{label}</a>
          ))}
          <a href="#contacto" className="rounded-full px-5 py-3 font-bold text-[#1c4285]" style={{ backgroundColor: YELLOW }}>Solicitar asesoramiento</a>
        </nav>
        <button className="rounded-xl border border-slate-200 p-2 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Abrir menú">
          {open ? "×" : "☰"}
        </button>
      </div>
      {open && (
        <div className="border-t bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4 text-sm font-semibold">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function VisualImage({ src, label, dark = false }) {
  return (
    <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-[#1c4285]/10">
      <div className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
        <img src={src} alt={label} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6">
          <div className={`rounded-2xl p-5 backdrop-blur-md ${dark ? "bg-[#1c4285]/80 text-white" : "bg-white/85"}`}>
            <p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: dark ? YELLOW : BLUE }}>SIMER INDUSTRIAL</p>
            <p className="mt-2 text-2xl font-bold" style={{ fontFamily: "Carlito, Arial, sans-serif", color: dark ? "white" : BLUE }}>{label}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero({ badge, title, text, primaryCta, secondaryCta, image, imageLabel, dark = false }) {
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-[#1c4285] text-white" : "bg-white text-slate-900"}`}>
      <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-bl from-[#ffcf00]/15 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div className="relative z-10">
          <div className={`mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${dark ? "border border-white/15 bg-white/10" : "border border-[#1c4285]/15 bg-[#1c4285]/5"}`} style={{ color: dark ? "white" : BLUE }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: YELLOW }} />{badge}
          </div>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" style={{ color: dark ? "white" : BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h1>
          <p className={`mt-6 max-w-2xl text-lg leading-8 ${dark ? "text-white/80" : "text-slate-600"}`}>{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contacto" className="inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-bold text-[#1c4285] shadow-lg shadow-yellow-200/30" style={{ backgroundColor: YELLOW }}>{primaryCta} <span className="ml-2">→</span></a>
            {secondaryCta && <a href="#captacion-valoracion" className={`inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-bold ${dark ? "border border-white/20 text-white" : "border border-[#1c4285]/20 bg-white text-[#1c4285]"}`}>{secondaryCta}</a>}
          </div>
        </div>
        <VisualImage src={image} label={imageLabel} dark={dark} />
      </div>
    </section>
  );
}

function ServiceGrid({ title, eyebrow, items, background = "bg-white" }) {
  return (
    <section className={`${background} py-16`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {eyebrow && <span className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: BLUE }}>{eyebrow}</span>}
        <h2 className="mt-3 text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map(([itemTitle, text, points]) => (
            <article key={itemTitle} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-2xl font-bold" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{itemTitle}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-600">
                {points.map((point) => <li key={point} className="flex items-start gap-2"><span className="font-black" style={{ color: YELLOW }}>✓</span><span>{point}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CardsSection({ eyebrow, title, items, dark = false }) {
  return (
    <section className={`${dark ? "bg-[#1c4285] text-white" : "bg-white text-slate-900"} py-16`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {eyebrow && <span className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: dark ? YELLOW : BLUE }}>{eyebrow}</span>}
        <h2 className="mt-3 text-3xl font-bold md:text-5xl" style={{ color: dark ? "white" : BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([itemTitle, itemText], index) => (
            <div key={itemTitle} className={`rounded-[1.5rem] p-6 ${dark ? "border border-white/10 bg-white/5" : "border border-slate-200 bg-[#f7f8fb]"}`}>
              <Icon symbol={String(index + 1)} dark={dark} />
              <h3 className="mt-5 text-xl font-bold" style={{ color: dark ? "white" : BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{itemTitle}</h3>
              <p className={`mt-3 text-sm leading-6 ${dark ? "text-white/75" : "text-slate-600"}`}>{itemText}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection({ title, items, background = "bg-white" }) {
  return (
    <section className={`${background} py-16`}>
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <h2 className="text-center text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h2>
        <div className="mt-10 space-y-4">
          {items.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold" style={{ color: BLUE }}>{question}</summary>
              <p className="mt-3 leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ title, text, cta }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] bg-[#1c4285] p-8 text-white lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold md:text-5xl" style={{ fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h2>
            <p className="mt-4 max-w-2xl text-white/80">{text}</p>
          </div>
          <div className="flex lg:justify-end">
            <a href="#contacto" className="inline-flex items-center rounded-full px-7 py-4 text-sm font-bold text-[#1c4285]" style={{ backgroundColor: YELLOW }}>{cta} <span className="ml-2">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseSection({ title, text }) {
  const cases = [
    ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1400&auto=format&fit=crop", "Reconversión industrial", "Optimización y reposicionamiento de nave industrial para nuevo operador logístico."],
    ["https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1400&auto=format&fit=crop", "Proyecto técnico", "Evaluación técnica y adaptación operativa para empresa industrial en expansión."],
    ["https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400&auto=format&fit=crop", "Desarrollo urbanístico", "Análisis urbanístico y estratégico para desarrollo de nuevo suelo industrial."],
  ];

  return (
    <section className="bg-[#f7f8fb] py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <span className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: BLUE }}>Casos reales</span>
        <h2 className="mt-3 text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h2>
        <p className="mt-4 max-w-2xl text-slate-600">{text}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cases.map(([image, caseTitle, description], index) => (
            <div key={caseTitle} className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative overflow-hidden">
                <img src={image} alt={caseTitle} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#1c4285] backdrop-blur-sm">Caso {index + 1}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>{caseTitle}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm({ valuation = false }) {
  return (
    <section id="contacto" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-[#1c4285]/10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-[#1c4285] p-8 text-white lg:p-12">
          <h2 className="text-3xl font-bold md:text-5xl" style={{ fontFamily: "Carlito, Arial, sans-serif" }}>{valuation ? "Solicita una valoración" : "Hablemos de tu activo industrial"}</h2>
          <p className="mt-5 leading-8 text-white/80">{valuation ? "Cuéntanos las características principales de tu nave o solar y prepararemos una primera orientación de valor." : "Rellena el formulario y un consultor de SIMER revisará tu caso para orientarte sobre la mejor estrategia."}</p>
          <div className="mt-8 rounded-2xl bg-white/10 p-5 text-sm leading-7 text-white/80">Ideal para propietarios, empresas, patrimoniales, fondos e inversores que buscan criterio antes de vender, alquilar, comprar o valorar.</div>
        </div>
        <form className="grid gap-4 p-8 lg:p-12">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Nombre" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Empresa" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Teléfono" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Email" />
          </div>
          {valuation ? (
            <div className="grid gap-4 md:grid-cols-2">
              <select className="rounded-xl border border-slate-200 px-4 py-3 text-slate-500"><option>Nave o solar</option><option>Nave industrial</option><option>Solar industrial</option></select>
              <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Superficie" />
              <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Ubicación exacta" />
              <select className="rounded-xl border border-slate-200 px-4 py-3 text-slate-500"><option>Operación deseada</option><option>Venta</option><option>Alquiler</option><option>Inversión</option></select>
            </div>
          ) : (
            <select className="rounded-xl border border-slate-200 px-4 py-3 text-slate-500"><option>Tipo de consulta</option><option>Valoración de activo</option><option>Urbanismo</option><option>Asesoramiento técnico</option><option>Asesoramiento jurídico</option></select>
          )}
          <textarea className="min-h-32 rounded-xl border border-slate-200 px-4 py-3" placeholder="Comentarios" />
          <button type="button" className="mt-2 inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-bold text-[#1c4285]" style={{ backgroundColor: YELLOW }}>{valuation ? "Solicitar valoración" : "Enviar consulta"} <span className="ml-2">→</span></button>
        </form>
      </div>
    </section>
  );
}

function MainConsultoriaPage() {
  return (
    <section id="consultoria" className="scroll-mt-24">
      <Hero badge="Especialistas en patrimonio industrial" title="Consultoría industrial para propietarios, empresas e inversores" text="Analizamos el potencial de naves, suelo industrial y activos logísticos para ayudarte a tomar decisiones con criterio, visión de mercado y conocimiento real del entorno industrial." primaryCta="Solicitar asesoramiento" secondaryCta="Valorar mi activo" image={imageMap.main} imageLabel="Nave industrial moderna / reunión técnica" />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="grid gap-10 rounded-[2rem] bg-[#1c4285] p-8 text-white lg:grid-cols-[0.8fr_1.2fr] lg:p-12"><h2 className="text-3xl font-bold md:text-5xl" style={{ fontFamily: "Carlito, Arial, sans-serif" }}>Especializados en activos industriales</h2><div className="space-y-5 text-base leading-8 text-white/85"><p>En SIMER trabajamos junto a empresas, propietarios e inversores que necesitan algo más que una intermediación inmobiliaria.</p><p>Combinamos experiencia comercial, conocimiento técnico y visión patrimonial para identificar oportunidades, reducir incertidumbre y optimizar cada operación.</p></div></div></section>
      <section id="servicios" className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><span className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: BLUE }}>Servicios</span><h2 className="mt-3 text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>Áreas donde intervenimos</h2></div><p className="max-w-xl text-slate-600">Una estructura de servicios pensada para acompañar decisiones patrimoniales, técnicas y comerciales en el mercado industrial.</p></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(([title, text, href], index) => <article key={title} className={`rounded-[1.5rem] border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${index === 4 ? "border-[#ffcf00] bg-[#1c4285] text-white" : "border-slate-200 bg-white"}`}><Icon symbol={index === 4 ? "★" : "✓"} dark={index === 4} /><h3 className="mt-6 text-2xl font-bold" style={{ fontFamily: "Carlito, Arial, sans-serif" }}>{title}</h3><p className={`mt-3 leading-7 ${index === 4 ? "text-white/85" : "text-slate-600"}`}>{text}</p><a className={`mt-6 inline-flex items-center text-sm font-bold ${index === 4 ? "text-[#ffcf00]" : "text-[#1c4285]"}`} href={href}>Ver apartado <span className="ml-2">→</span></a></article>)}</div></section>
      <CardsSection eyebrow="Diferencial" title="¿Por qué confiar en SIMER?" items={trust} />
      <CardsSection eyebrow="Clientes" title="A quién ayudamos" items={clients} />
      <CTASection title="¿Necesitas asesoramiento sobre un activo industrial?" text="Cuéntanos qué tipo de inmueble tienes o qué operación estás valorando. Te orientaremos con una mirada técnica, comercial y patrimonial." cta="Solicitar asesoramiento" />
      <FAQSection title="Preguntas frecuentes" items={mainFaqs} />
    </section>
  );
}

function UrbanismoPage() {
  return <section id="urbanismo" className="scroll-mt-24"><Hero badge="Urbanismo industrial" title="Consultoría urbanística para suelo y activos industriales" text="Analizamos la viabilidad y el potencial urbanístico de solares, naves y proyectos industriales para ayudarte a tomar decisiones seguras y rentables. En SIMER acompañamos a propietarios, empresas e inversores en procesos de análisis urbanístico, desarrollo industrial y detección de oportunidades. Nuestro principal objetivo es minimizar riesgos y detectar oportunidades antes de tomar decisiones." primaryCta="Solicitar estudio urbanístico" image={imageMap.urbanismo} imageLabel="Plano urbanístico sobre mesa / vista aérea solar industrial" /><ServiceGrid title="Servicios urbanísticos" eyebrow="Urbanismo" items={urbanismoServices} background="bg-[#f7f8fb]" /><CardsSection eyebrow="Cuándo actuar" title="¿Cuándo necesitas un estudio urbanístico?" items={urbanismoMoments} /><CTASection title="¿Quieres saber el potencial de tu activo?" text="Descubrimos la viabilidad, limitaciones y oportunidades de tu nave o solar antes de tomar decisiones importantes." cta="Solicitar análisis urbanístico" /><CaseSection title="Casos de éxito" text="Espacio reservado para añadir varios casos de éxito en consultorías urbanísticas." /><FAQSection title="Preguntas frecuentes sobre urbanismo industrial" items={urbanismoFaqs} /></section>;
}

function TechnicalPage() {
  return <section id="asesoramiento-tecnico" className="scroll-mt-24"><Hero badge="Asesoramiento técnico" title="Asesoramiento técnico industrial" text="Analizamos el estado, funcionalidad y el potencial operativo de cada inmueble para ayudarte a tomar decisiones con seguridad. Cada activo tiene características técnicas que influyen directamente en su valor, funcionalidad y capacidad operativa." primaryCta="Solicitar asesoramiento técnico" image={imageMap.tecnico} imageLabel="Inspección técnica de nave industrial / ingeniero revisando instalaciones" /><section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="rounded-[2rem] bg-[#1c4285] p-8 text-white lg:p-12"><h2 className="text-3xl font-bold md:text-5xl" style={{ fontFamily: "Carlito, Arial, sans-serif" }}>Evaluación técnica</h2><p className="mt-5 max-w-3xl leading-8 text-white/80">En SIMER analizamos los aspectos técnicos clave para ayudarte a identificar oportunidades, prevenir riesgos y optimizar decisiones de compra, venta o inversión.</p></div></section><ServiceGrid title="Servicios técnicos" eyebrow="Evaluación técnica" items={technicalServices} background="bg-[#f7f8fb]" /><CardsSection eyebrow="Momentos clave" title="¿Cuándo es importante un análisis técnico?" items={technicalMoments} /><CTASection title="¿Necesitas analizar un activo industrial?" text="Te ayudamos a evaluar el estado, funcionalidad y potencial técnico de tu nave o solar industrial antes de tomar decisiones importantes." cta="Solicitar asesoramiento técnico" /><CaseSection title="Casos reales" text="Espacio reservado para añadir varios casos sobre asesoramiento técnico y fotografías reales de activos." /><FAQSection title="Preguntas frecuentes sobre asesoramiento técnico" items={technicalFaqs} /></section>;
}

function LegalPage() {
  return <section id="asesoramiento-juridico" className="scroll-mt-24"><Hero badge="Asesoramiento jurídico" title="Protección en operaciones inmobiliarias" text="En SIMER ofrecemos asistencia legal orientada al sector industrial, para ayudarte a operar con seguridad y minimizar riesgos. Se requiere un análisis legal para garantizar la transparencia y viabilidad de la operación." primaryCta="Solicitar asesoramiento jurídico" image={imageMap.juridico} imageLabel="Reunión jurídica/corporativa / documentación técnica y legal" /><section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#1c4285]/10 lg:p-12"><h2 className="text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>Seguridad jurídica</h2><p className="mt-5 max-w-3xl leading-8 text-slate-600">Nuestro objetivo es ayudarte a tomar decisiones con mayor seguridad jurídica y reducir posibles contingencias antes, durante y después de cada operación.</p></div></section><ServiceGrid title="Servicios jurídicos" eyebrow="Protección legal" items={legalServices} background="bg-[#f7f8fb]" /><CardsSection eyebrow="Momentos clave" title="¿Cuándo es importante el asesoramiento jurídico?" items={legalMoments} dark /><CTASection title="¿Necesitas seguridad jurídica para una operación industrial?" text="Te ayudamos a revisar documentación, contratos y riesgos antes de avanzar en una operación inmobiliaria industrial." cta="Solicitar asesoramiento jurídico" /><FAQSection title="Preguntas frecuentes sobre asesoramiento jurídico" items={legalFaqs} /></section>;
}

function ValuationPage() {
  return <section id="captacion-valoracion" className="scroll-mt-24"><Hero badge="Captación y valoración" title="Captación y valoración de naves y suelo industrial" text="Determinamos el valor real de tu activo y diseñamos la mejor estrategia para vender, alquilar o rentabilizar tu propiedad. Conocer el valor real es clave para tomar buenas decisiones." primaryCta="Solicitar valoración" image={imageMap.valoracion} imageLabel="Consultor mostrando datos de mercado / propietario y asesor revisando activo" dark /><section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#1c4285]/10 lg:p-12"><h2 className="text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>Visión estratégica y conocimiento de mercado</h2><p className="mt-5 max-w-3xl leading-8 text-slate-600">En SIMER analizamos cada activo desde una perspectiva técnica, comercial y estratégica para ayudarte a comercializar o rentabilizar tu propiedad en las mejores condiciones posibles.</p></div></section><ServiceGrid title="Servicios principales" eyebrow="Captación y valoración" items={valuationServices} background="bg-[#f7f8fb]" /><CardsSection eyebrow="Valor de mercado" title="¿Qué factores influyen en el valor de un activo?" items={valuationFactors} /><section className="bg-[#1c4285] py-16 text-white"><div className="mx-auto max-w-7xl px-5 lg:px-8"><span className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: YELLOW }}>Proceso</span><h2 className="mt-3 text-3xl font-bold md:text-5xl" style={{ fontFamily: "Carlito, Arial, sans-serif" }}>Proceso de trabajo</h2><div className="mt-10 grid gap-5 md:grid-cols-5">{valuationProcess.map((step, index) => <div key={step} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold" style={{ backgroundColor: YELLOW, color: BLUE }}>{index + 1}</div><p className="font-semibold">{step}</p></div>)}</div></div></section><CTASection title="¿Quieres conocer el valor real de tu nave o solar?" text="Nuestro equipo puede ayudarte a analizar el potencial de tu activo." cta="Solicitar valoración" /><section className="bg-white py-16"><div className="mx-auto max-w-7xl px-5 lg:px-8"><span className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: BLUE }}>Indicadores de confianza</span><h2 className="mt-3 text-3xl font-bold md:text-5xl" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>Testimonios y cifras</h2><div className="mt-10 grid gap-5 md:grid-cols-4">{["Zonas donde somos referencia", "Activos comercializados", "Metros cuadrados gestionados", "Operaciones cerradas"].map((item) => <div key={item} className="rounded-[1.5rem] border border-dashed border-[#1c4285]/25 bg-[#f7f8fb] p-6 text-center"><p className="text-4xl font-bold" style={{ color: BLUE, fontFamily: "Carlito, Arial, sans-serif" }}>+00</p><p className="mt-2 text-sm text-slate-600">{item}</p></div>)}</div></div></section><FAQSection title="Preguntas frecuentes sobre captación y valoración" items={valuationFaqs} background="bg-[#f7f8fb]" /><ContactForm valuation /></section>;
}

function Footer() {
  return <footer className="border-t border-slate-200 bg-white px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center"><Logo /><p className="text-sm text-slate-500">© SIMER · Consultoría industrial e inmobiliaria</p></div></footer>;
}

export default function SimerConsultoriaIndustrialMockup() {
  const testsPassed = useMemo(() => runContentSelfTests(), []);

  return (
    <main className="min-h-screen bg-[#f7f8fb] text-slate-900" style={{ fontFamily: "Montserrat, Arial, sans-serif" }}>
      <Header />
      {!testsPassed && <div className="bg-red-50 px-5 py-3 text-center text-sm font-semibold text-red-700">Revisa el contenido: faltan bloques necesarios para renderizar la página.</div>}
      <MainConsultoriaPage />
      <UrbanismoPage />
      <TechnicalPage />
      <LegalPage />
      <ValuationPage />
      <ContactForm />
      <Footer />
    </main>
  );
}
