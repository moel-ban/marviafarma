import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const now = new Date();
const eur = (value) => Number(value).toFixed(2);

const categories = [
  {
    slug: "viagra-generico",
    name: "Viagra Genérico",
    description: "Productos con sildenafilo disponibles en diferentes concentraciones.",
    longDescription:
      "El Viagra genérico reúne los productos cuyo principio activo es el sildenafilo. En este catálogo puedes consultar las presentaciones Cenforce disponibles —100 mg, 150 mg, 200 mg y Cenforce D— con información sobre composición, formato y disponibilidad.",
    position: 1,
    image: "/images/products/cenforce-100-mg.webp",
    seoTitle: "Viagra Genérico (Sildenafilo) en España: precios y opciones | Saludonnet",
    seoDescription:
      "Consulta las presentaciones Cenforce con sildenafilo 100, 150 y 200 mg, composición, formatos y disponibilidad informativa.",
  },
  {
    slug: "cialis-generico",
    name: "Cialis Genérico",
    description: "Productos con tadalafilo disponibles en diferentes concentraciones.",
    longDescription:
      "El Cialis genérico reúne los productos cuyo principio activo es el tadalafilo. Consulta las presentaciones Vidalista 20 mg, 40 mg, 60 mg y 80 mg, su fabricante, formato y disponibilidad.",
    position: 2,
    image: "/images/products/vidalista-20-mg.webp",
    seoTitle: "Cialis Genérico (Tadalafilo) en España: precios y opciones | Saludonnet",
    seoDescription:
      "Consulta las presentaciones Vidalista con tadalafilo 20, 40, 60 y 80 mg, composición, formatos y disponibilidad informativa.",
  },
  {
    slug: "kamagra",
    name: "KAMAGRA",
    description: "Presentaciones Kamagra, incluido el formato Oral Jelly.",
    longDescription:
      "Productos Kamagra disponibles en diferentes presentaciones, incluidos comprimidos y gel oral. Consulta principio activo, fabricante, formato y disponibilidad.",
    position: 3,
    image: "/images/products/kamagra-oral-jelly.webp",
    seoTitle: "Kamagra: presentaciones y información | Saludonnet",
    seoDescription:
      "Consulta las presentaciones Kamagra Oral Jelly y Super Kamagra, su composición, formato y disponibilidad informativa.",
  },
  {
    slug: "dapoxetina",
    name: "DAPOXETINA",
    description: "Productos que incluyen dapoxetina entre sus principios activos.",
    longDescription:
      "Selección de productos combinados que incluyen dapoxetina entre sus principios activos. Consulta la ficha de cada presentación para conocer su composición y disponibilidad.",
    position: 4,
    image: "/images/products/super-kamagra.webp",
    seoTitle: "Dapoxetina: productos y información | Saludonnet",
    seoDescription:
      "Consulta los productos que incluyen dapoxetina en su composición, con información sobre formato y disponibilidad.",
  },
  {
    slug: "bienestar",
    name: "Bienestar",
    description: "Productos de parafarmacia de libre acceso para el bienestar diario.",
    longDescription:
      "Selección de productos de parafarmacia de libre acceso. Esta categoría se utiliza para demostrar el flujo de compra completo con artículos no sujetos a prescripción.",
    position: 5,
    showInNavigation: false,
    showInCatalog: false,
    image: "/images/products/vitamina-c.svg",
    seoTitle: "Bienestar | Saludonnet",
    seoDescription: "Productos de parafarmacia de libre acceso para el bienestar diario.",
  },
];

const standardVariants = (sku, label = "Unidades", freePack = false) => [
  { name: `10 ${label}`, sku: `${sku}-10`, price: "44.95", compareAtPrice: "64.00", units: 10, position: 0, stock: 60 },
  { name: `20 ${label}`, sku: `${sku}-20`, price: "59.95", compareAtPrice: "79.95", units: 20, position: 1, stock: 48, isDefault: true },
  { name: freePack ? "30 + 10 GRATIS" : `30 ${label}`, sku: `${sku}-30`, price: "89.95", compareAtPrice: "119.95", units: freePack ? 40 : 30, position: 2, stock: 30 },
];

const products = [
  {
    slug: "cenforce-100-mg",
    name: "Cenforce 100 mg",
    category: "viagra-generico",
    sku: "CEN-100",
    shortDescription:
      "Cenforce 100 mg contiene sildenafilo 100 mg por comprimido. Es la concentración de referencia de la gama Cenforce, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Cenforce 100 mg contiene sildenafilo 100 mg por comprimido. Es la concentración de referencia de la gama Cenforce, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Sildenafilo 100 mg",
    concentration: "100 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/cenforce-100-mg.webp",
    featured: true,
    badge: "Oferta",
    variants: standardVariants("CEN-100", "Unidades", true),
    attributes: [
      ["Producto", "Cenforce 100 mg"],
      ["Principio activo", "Sildenafilo"],
      ["Concentración", "100 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds · 20 uds · 30 + 10 GRATIS"],
    ],
    related: ["cenforce-150-mg", "cenforce-200-mg", "cenforce-d"],
    seoTitle: "Cenforce 100 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Cenforce 100 mg con sildenafilo 100 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "cenforce-150-mg",
    name: "Cenforce 150 mg",
    category: "viagra-generico",
    sku: "CEN-150",
    shortDescription:
      "Cenforce 150 mg contiene sildenafilo 150 mg por comprimido, fabricado por Centurion Laboratories. Concentración superior de la gama Cenforce, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Cenforce 150 mg contiene sildenafilo 150 mg por comprimido, fabricado por Centurion Laboratories. Concentración superior de la gama Cenforce, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Sildenafilo 150 mg",
    concentration: "150 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/cenforce-150-mg.webp",
    badge: "Oferta",
    variants: standardVariants("CEN-150", "Unidades", true),
    attributes: [
      ["Producto", "Cenforce 150 mg"],
      ["Principio activo", "Sildenafilo"],
      ["Concentración", "150 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
       ["Presentaciones", "10 uds · 20 uds · 30 + 10 GRATIS"],
    ],
    related: ["cenforce-100-mg", "cenforce-200-mg", "cenforce-d"],
    seoTitle: "Cenforce 150 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Cenforce 150 mg con sildenafilo 150 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "cenforce-200-mg",
    name: "Cenforce 200 mg",
    category: "viagra-generico",
    sku: "CEN-200",
    shortDescription:
      "Cenforce 200 mg contiene sildenafilo 200 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta de sildenafilo disponible en la gama Cenforce.",
    description:
      "Cenforce 200 mg contiene sildenafilo 200 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta de sildenafilo disponible en la gama Cenforce.",
    ingredients: "Sildenafilo 200 mg",
    concentration: "200 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/cenforce-200-mg.webp",
    badge: "Oferta",
    variants: standardVariants("CEN-200"),
    attributes: [
      ["Producto", "Cenforce 200 mg"],
      ["Principio activo", "Sildenafilo"],
      ["Concentración", "200 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds · 20 uds · 30 uds"],
    ],
    related: ["cenforce-100-mg", "cenforce-150-mg", "cenforce-d"],
    seoTitle: "Cenforce 200 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Cenforce 200 mg con sildenafilo 200 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "cenforce-d",
    name: "Cenforce D",
    category: "viagra-generico",
    secondaryCategory: "dapoxetina",
    sku: "CEN-D",
    shortDescription:
      "Cenforce D es una presentación combinada en comprimidos con sildenafilo 100 mg y dapoxetina 60 mg por unidad, fabricado por Centurion Laboratories.",
    description:
      "Cenforce D es una presentación combinada en comprimidos con sildenafilo 100 mg y dapoxetina 60 mg por unidad, fabricado por Centurion Laboratories.",
    ingredients: "Sildenafilo 100 mg + Dapoxetina 60 mg",
    concentration: "100 mg + 60 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/cenforce-d.webp",
    badge: "Oferta",
    variants: standardVariants("CEN-D"),
    attributes: [
      ["Producto", "Cenforce D"],
      ["Principio activo", "Sildenafilo + Dapoxetina"],
      ["Concentración", "100 mg + 60 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
        ["Presentaciones", "10 uds · 20 uds · 30 uds"],
    ],
    related: ["cenforce-100-mg", "super-kamagra", "cenforce-150-mg"],
    seoTitle: "Cenforce D: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Cenforce D combina sildenafilo 100 mg y dapoxetina 60 mg. Consulta composición, formatos y disponibilidad informativa.",
  },
  {
    slug: "vidalista-20-mg",
    name: "Vidalista 20 mg",
    category: "cialis-generico",
    sku: "VID-20",
    shortDescription:
      "Vidalista 20 mg contiene tadalafilo 20 mg por comprimido. Es la concentración de referencia de la gama Vidalista, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Vidalista 20 mg contiene tadalafilo 20 mg por comprimido. Es la concentración de referencia de la gama Vidalista, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Tadalafilo 20 mg",
    concentration: "20 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/vidalista-20-mg.webp",
    featured: true,
    badge: "Oferta",
    variants: standardVariants("VID-20", "Unidades", true),
    attributes: [
      ["Producto", "Vidalista 20 mg"],
      ["Principio activo", "Tadalafilo"],
      ["Concentración", "20 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds · 20 uds · 30 + 10 GRATIS"],
    ],
    related: ["vidalista-40-mg", "vidalista-60-mg", "vidalista-80-mg"],
    seoTitle: "Vidalista 20 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Vidalista 20 mg con tadalafilo 20 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "vidalista-40-mg",
    name: "Vidalista 40 mg",
    category: "cialis-generico",
    sku: "VID-40",
    shortDescription:
      "Vidalista 40 mg contiene tadalafilo 40 mg por comprimido, fabricado por Centurion Laboratories. Concentración intermedia de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Vidalista 40 mg contiene tadalafilo 40 mg por comprimido, fabricado por Centurion Laboratories. Concentración intermedia de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Tadalafilo 40 mg",
    concentration: "40 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/vidalista-40-mg.webp",
    badge: "Oferta",
    variants: standardVariants("VID-40"),
    attributes: [
      ["Producto", "Vidalista 40 mg"],
      ["Principio activo", "Tadalafilo"],
      ["Concentración", "40 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds · 20 uds · 30 uds"],
    ],
    related: ["vidalista-20-mg", "vidalista-60-mg", "vidalista-80-mg"],
    seoTitle: "Vidalista 40 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Vidalista 40 mg con tadalafilo 40 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "vidalista-60-mg",
    name: "Vidalista 60 mg",
    category: "cialis-generico",
    sku: "VID-60",
    shortDescription:
      "Vidalista 60 mg contiene tadalafilo 60 mg por comprimido, fabricado por Centurion Laboratories. Concentración avanzada de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Vidalista 60 mg contiene tadalafilo 60 mg por comprimido, fabricado por Centurion Laboratories. Concentración avanzada de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Tadalafilo 60 mg",
    concentration: "60 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/vidalista-60-mg.webp",
    badge: "Oferta",
    variants: standardVariants("VID-60"),
    attributes: [
      ["Producto", "Vidalista 60 mg"],
      ["Principio activo", "Tadalafilo"],
      ["Concentración", "60 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
       ["Presentaciones", "10 uds · 20 uds · 30 uds"],
    ],
    related: ["vidalista-20-mg", "vidalista-40-mg", "vidalista-80-mg"],
    seoTitle: "Vidalista 60 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Vidalista 60 mg con tadalafilo 60 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "vidalista-80-mg",
    name: "Vidalista 80 mg",
    category: "cialis-generico",
    sku: "VID-80",
    shortDescription:
      "Vidalista 80 mg contiene tadalafilo 80 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta disponible en la gama Vidalista.",
    description:
      "Vidalista 80 mg contiene tadalafilo 80 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta disponible en la gama Vidalista.",
    ingredients: "Tadalafilo 80 mg",
    concentration: "80 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/vidalista-80-mg.webp",
    badge: "Oferta",
    variants: standardVariants("VID-80"),
    attributes: [
      ["Producto", "Vidalista 80 mg"],
      ["Principio activo", "Tadalafilo"],
      ["Concentración", "80 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds · 20 uds · 30 uds"],
    ],
    related: ["vidalista-20-mg", "vidalista-40-mg", "vidalista-60-mg"],
    seoTitle: "Vidalista 80 mg: información, composición y presentaciones | Saludonnet",
    seoDescription:
      "Vidalista 80 mg con tadalafilo 80 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
  },
  {
    slug: "kamagra-oral-jelly",
    name: "Kamagra Oral Jelly – 7 sobres",
    category: "kamagra",
    sku: "KAM-OJ",
    shortDescription:
      "Kamagra Oral Jelly es una presentación de sildenafilo 100 mg en formato de gel oral, distribuida en sobres individuales de dosis única. A diferencia de los comprimidos de la misma gama, la presentación es en gel, fabricada por Ajanta Pharma.",
    description:
      "Kamagra Oral Jelly es una presentación de sildenafilo 100 mg en formato de gel oral, distribuida en sobres individuales de dosis única. A diferencia de los comprimidos de la misma gama, la presentación es en gel, fabricada por Ajanta Pharma.",
    ingredients: "Sildenafilo 100 mg",
    concentration: "100 mg",
    format: "7 sobres de gel oral",
    manufacturer: "Ajanta Pharma",
    image: "/images/products/kamagra-oral-jelly.webp",
    featured: true,
    badge: "Oferta",
    variants: [
      { name: "7 sobres", sku: "KAM-OJ-7", price: "62.95", compareAtPrice: "69.95", units: 7, position: 0, stock: 40, isDefault: true },
      { name: "14 sobres", sku: "KAM-OJ-14", price: "119.95", compareAtPrice: "128.95", units: 14, position: 1, stock: 25 },
      { name: "21 + 7 sobres", sku: "KAM-OJ-28", price: "169.95", compareAtPrice: "180.95", units: 28, position: 2, stock: 18 },
    ],
    attributes: [
      ["Producto", "Kamagra Oral Jelly"],
      ["Principio activo", "Sildenafilo"],
      ["Concentración", "100 mg"],
      ["Fabricante", "Ajanta Pharma"],
      ["Formato", "Gel oral"],
      ["Presentaciones", "7 · 14 · 21 + 7 sobres"],
    ],
    related: ["super-kamagra", "cenforce-100-mg", "cenforce-150-mg"],
    seoTitle: "Kamagra Oral Jelly: información y presentaciones | Saludonnet",
    seoDescription:
      "Kamagra Oral Jelly con sildenafilo 100 mg en sobres de gel oral. Consulta composición, formatos y disponibilidad informativa.",
  },
  {
    slug: "super-kamagra",
    name: "Super Kamagra",
    category: "kamagra",
    secondaryCategory: "dapoxetina",
    sku: "SUP-KAM",
    shortDescription:
      "Super Kamagra es una presentación combinada de sildenafilo y dapoxetina en comprimidos, fabricada por Ajanta Pharma.",
    description:
      "Super Kamagra es una presentación combinada de sildenafilo y dapoxetina en comprimidos, fabricada por Ajanta Pharma.",
    ingredients: "Sildenafilo + Dapoxetina",
    concentration: "100 mg + 60 mg",
    format: "Comprimidos",
    manufacturer: "Ajanta Pharma",
    image: "/images/products/super-kamagra.webp",
    badge: "Oferta",
    variants: [
      { name: "4 Unidades", sku: "SUP-KAM-4", price: "29.95", compareAtPrice: "65.00", units: 4, position: 0, stock: 55 },
      { name: "8 Unidades", sku: "SUP-KAM-8", price: "44.95", compareAtPrice: "69.95", units: 8, position: 1, stock: 40, isDefault: true },
      { name: "12 Unidades", sku: "SUP-KAM-12", price: "59.95", compareAtPrice: "99.95", units: 12, position: 2, stock: 22 },
    ],
    attributes: [
      ["Producto", "Super Kamagra"],
      ["Principio activo", "Sildenafilo + Dapoxetina"],
      ["Concentración", "100 mg + 60 mg"],
      ["Fabricante", "Ajanta Pharma"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "4 · 8 · 12 uds"],
    ],
    related: ["kamagra-oral-jelly", "cenforce-d", "cenforce-100-mg"],
    seoTitle: "Super Kamagra: información y presentaciones | Saludonnet",
    seoDescription:
      "Super Kamagra combina sildenafilo y dapoxetina. Consulta composición, formatos y disponibilidad informativa.",
  }
];

const longDescription = (name, ingredient, manufacturer, format) => `
<h2>¿Qué es ${name}?</h2>
<p>${name} es una presentación que contiene ${ingredient} y se comercializa en formato de ${format.toLowerCase()}. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p>
<p>El fabricante indicado en el catálogo es ${manufacturer}. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p>
<h2>Información de seguridad</h2>
<p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p>
<h2>Uso responsable</h2>
<p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Saludonnet mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>
`;

const blogCategories = [
  ["salud-sexual-masculina", "Salud sexual masculina", 1],
  ["sildenafilo", "Sildenafilo", 2],
  ["viagra", "Viagra", 3],
  ["tadalafilo", "Tadalafilo", 4],
  ["comparativas", "Comparativas", 5],
  ["kamagra", "Kamagra", 6],
  ["dapoxetina", "Dapoxetina", 7],
  ["guias-de-productos", "Guías de productos", 8],
  ["tratamientos", "Tratamientos", 9],
  ["bienestar", "Bienestar", 10],
  ["hormonas", "Hormonas", 11],
];

const blogSeed = [
  {
    slug: "disfuncion-erectil",
    title: "Disfunción eréctil: causas, evaluación y opciones de tratamiento",
    cat: "salud-sexual-masculina",
    excerpt:
      "Una guía informativa sobre las causas de la disfunción eréctil, cómo se evalúa y qué opciones existen para consultar con un profesional sanitario.",
    reading: 22,
    featured: true,
    sections: [
      ["Qué es la disfunción eréctil", "La disfunción eréctil es la dificultad persistente para conseguir o mantener una erección suficiente para una actividad sexual satisfactoria. No se trata de un episodio aislado: para hablar de disfunción eréctil se valora la persistencia y el impacto en la vida sexual."],
      ["Causas frecuentes", "Puede tener causas vasculares, neurológicas, hormonales, psicológicas o relacionadas con medicamentos y hábitos. El estrés, el tabaquismo, el sedentarismo, el consumo de alcohol y determinadas enfermedades crónicas son factores que conviene revisar con un profesional."],
      ["Cómo se evalúa", "La evaluación suele incluir una historia clínica, revisión de medicamentos y factores de riesgo, exploración cuando procede y, en algunos casos, pruebas complementarias. La valoración individual es imprescindible."],
      ["Opciones de tratamiento", "Las opciones dependen de la causa y del contexto clínico. Pueden incluir cambios en el estilo de vida, tratamiento psicológico, medicamentos sujetos a prescripción u otras medidas indicadas por un profesional sanitario."],
      ["Cuándo consultar", "Consulta si el problema persiste, aparece de forma repentina, se acompaña de dolor, cambios en la micción o síntomas cardiovasculares, o si afecta de forma significativa a tu bienestar."],
    ],
  },
  {
    slug: "que-es-sildenafilo",
    title: "Sildenafilo: qué es, cómo funciona y qué debes saber",
    cat: "sildenafilo",
    excerpt:
      "Guía informativa sobre el sildenafilo: mecanismo de acción, presentaciones, precauciones y preguntas frecuentes.",
    reading: 13,
    sections: [
      ["Qué es", "El sildenafilo es un principio activo perteneciente al grupo de los inhibidores de la PDE5. Se utiliza en determinados tratamientos para la disfunción eréctil bajo indicación y supervisión de un profesional sanitario."],
      ["Cómo funciona", "Actúa favoreciendo la relajación del músculo liso vascular y el flujo sanguíneo en el tejido eréctil cuando existe estimulación sexual. No provoca una erección de forma automática."],
      ["Precauciones", "No debe combinarse con nitratos ni con determinados medicamentos para la presión arterial. Es importante revisar interacciones y contraindicaciones con un médico o farmacéutico."],
      ["Qué debes saber", "La dosis, la pauta y la idoneidad dependen de cada persona. No uses este principio activo sin una valoración profesional ni lo compartas con otras personas."],
    ],
  },
  {
    slug: "que-es-viagra",
    title: "Viagra: qué es, para qué sirve y opciones disponibles",
    cat: "viagra",
    excerpt:
      "Qué es Viagra, cuál es su principio activo y qué diferencia existe entre la marca y las presentaciones genéricas.",
    reading: 7,
    sections: [
      ["Viagra y sildenafilo", "Viagra es una marca comercial cuyo principio activo es el sildenafilo. Las presentaciones genéricas contienen el mismo principio activo, aunque pueden variar el fabricante, el envase y la información disponible."],
      ["Para qué se utiliza", "Se utiliza en el tratamiento de la disfunción eréctil bajo indicación médica. No es un producto de uso recreativo ni debe utilizarse sin valoración profesional."],
      ["Qué comparar", "Antes de valorar una opción, revisa composición, concentración, fabricante, formato y condiciones de dispensación. La información del catálogo no sustituye una consulta sanitaria."],
    ],
  },
  {
    slug: "tadalafilo",
    title: "Tadalafilo: qué es, cómo funciona y qué debes saber",
    cat: "tadalafilo",
    excerpt:
      "Información sobre el tadalafilo, su mecanismo de acción, duración orientativa y precauciones principales.",
    reading: 12,
    sections: [
      ["Qué es", "El tadalafilo es un inhibidor de la PDE5 utilizado en determinados tratamientos de disfunción eréctil. Su uso requiere valoración médica."],
      ["Cómo funciona", "Favorece el flujo sanguíneo en el tejido eréctil en presencia de estimulación sexual. La respuesta varía entre personas."],
      ["Precauciones", "No debe combinarse con nitratos. Revisa con un profesional las interacciones, contraindicaciones y efectos adversos."],
    ],
  },
  {
    slug: "sildenafilo-vs-tadalafilo",
    title: "Sildenafilo vs tadalafilo: diferencias y similitudes",
    cat: "comparativas",
    excerpt:
      "Comparativa informativa entre sildenafilo y tadalafilo: mecanismo, duración orientativa y factores a valorar.",
    reading: 11,
    sections: [
      ["Similitudes", "Ambos son inhibidores de la PDE5 y actúan sobre la respuesta vascular durante la estimulación sexual. Ninguno sustituye la valoración clínica."],
      ["Diferencias orientativas", "Pueden diferir en el inicio de acción, la duración orientativa y las presentaciones disponibles. Estas diferencias no implican que uno sea mejor que otro de forma universal."],
      ["Qué valorar", "La elección corresponde a un profesional sanitario, que valora el perfil clínico, los medicamentos concurrentes y las preferencias de la persona."],
    ],
  },
  {
    slug: "cialis-vs-viagra",
    title: "Cialis vs Viagra: diferencias entre tadalafilo y sildenafilo",
    cat: "comparativas",
    excerpt:
      "Diferencias entre Cialis (tadalafilo) y Viagra (sildenafilo), dos marcas con principios activos distintos.",
    reading: 10,
    sections: [
      ["Marcas y principios activos", "Cialis contiene tadalafilo y Viagra contiene sildenafilo. Son principios activos diferentes, aunque pertenecen a la misma familia farmacológica."],
      ["Duración e inicio", "La duración y el tiempo hasta el inicio del efecto pueden variar. La respuesta individual depende de múltiples factores."],
      ["Decisión clínica", "No elijas un tratamiento por comparaciones aisladas. Consulta con un profesional sanitario para valorar la opción adecuada."],
    ],
  },
  {
    slug: "kamagra-guia",
    title: "Kamagra: qué es y qué conviene comprobar antes de confiar en un producto",
    cat: "kamagra",
    excerpt:
      "Guía para entender qué es Kamagra, qué presentaciones existen y qué comprobaciones de seguridad conviene hacer.",
    reading: 18,
    sections: [
      ["Qué es Kamagra", "Kamagra es una denominación comercial asociada a presentaciones con sildenafilo. La información disponible varía según el fabricante y el canal."],
      ["Comprobaciones", "Antes de considerar cualquier producto, comprueba el principio activo, la concentración, el fabricante, el lote y la información de seguridad. Desconfía de envases sin trazabilidad."],
      ["Dispensación", "Los medicamentos sujetos a prescripción deben dispensarse conforme a la normativa aplicable. La compra por internet de estos productos puede ser ilegal y entrañar riesgos."],
    ],
  },
  {
    slug: "que-es-dapoxetina",
    title: "Dapoxetina: qué es y su relación con la eyaculación precoz",
    cat: "dapoxetina",
    excerpt:
      "Información sobre la dapoxetina, su uso en eyaculación precoz y las precauciones que deben valorarse.",
    reading: 20,
    sections: [
      ["Qué es", "La dapoxetina es un principio activo utilizado en determinados tratamientos de eyaculación precoz bajo indicación médica."],
      ["Cómo se valora", "La eyaculación precoz tiene un componente multifactorial. La evaluación profesional permite descartar causas médicas y valorar opciones adecuadas."],
      ["Precauciones", "No debe combinarse con determinados medicamentos. Es imprescindible revisar interacciones y contraindicaciones con un profesional sanitario."],
    ],
  },
  {
    slug: "salud-sexual-masculina",
    title: "Salud sexual masculina: hábitos, prevención y cuándo consultar",
    cat: "salud-sexual-masculina",
    excerpt:
      "Hábitos saludables, factores de riesgo y señales que aconsejan consultar con un profesional.",
    reading: 15,
    sections: [
      ["Salud cardiovascular y sexual", "La salud sexual está relacionada con la salud cardiovascular, el descanso, el estrés y los hábitos. Cuidar estos factores contribuye al bienestar general."],
      ["Hábitos", "La actividad física regular, una alimentación equilibrada, no fumar y moderar el alcohol son medidas útiles. No sustituyen la valoración de un profesional cuando existe un problema persistente."],
      ["Cuándo consultar", "Consulta si los síntomas persisten, aparecen cambios repentinos o afectan a tu calidad de vida. La información online no sustituye una consulta."],
    ],
  },
  {
    slug: "cenforce-100-150-200",
    title: "Cenforce 100, 150 y 200 mg: diferencias entre las presentaciones",
    cat: "guias-de-productos",
    excerpt:
      "Comparativa informativa de las presentaciones Cenforce y de los factores que deben valorarse antes de elegir.",
    reading: 16,
    sections: [
      ["Misma familia, distinta concentración", "Cenforce 100, 150 y 200 mg comparten principio activo y fabricante. La diferencia principal es la concentración por comprimido."],
      ["Qué no debe asumirse", "Una concentración mayor no equivale automáticamente a mayor eficacia. La idoneidad depende de la valoración clínica."],
      ["Cómo comparar", "Revisa composición, presentación, formato y condiciones de dispensación. Consulta siempre con un profesional sanitario."],
    ],
  },
  {
    slug: "vidalista-20-40-60-80",
    title: "Vidalista 20, 40, 60 y 80 mg: cómo comparar las presentaciones",
    cat: "guias-de-productos",
    excerpt:
      "Guía comparativa de las presentaciones Vidalista y de la información que conviene revisar.",
    reading: 14,
    sections: [
      ["Presentaciones", "Vidalista 20, 40, 60 y 80 mg contienen tadalafilo en distintas concentraciones. Cada presentación debe valorarse de forma individual."],
      ["Factores a revisar", "Composición, fabricante, formato, condiciones de dispensación y estado de salud son factores relevantes."],
      ["Uso responsable", "No utilices medicamentos sujetos a prescripción sin supervisión profesional."],
    ],
  },
  {
    slug: "pastillas-para-la-ereccion",
    title: "Pastillas para la erección: qué opciones existen y qué valorar",
    cat: "tratamientos",
    excerpt:
      "Panorama informativo de las opciones disponibles y de los factores que un profesional valora.",
    reading: 12,
    sections: [
      ["Opciones", "Existen distintas opciones terapéuticas para la disfunción eréctil. Su indicación depende de la causa y del perfil clínico."],
      ["Qué valorar", "Interacciones, contraindicaciones, efectos adversos y expectativas realistas son aspectos que deben revisarse con un profesional."],
      ["No todo es un medicamento", "Los hábitos, la salud cardiovascular y el bienestar psicológico también influyen. La información de esta guía es orientativa."],
    ],
  },
  {
    slug: "eyaculacion-precoz",
    title: "Eyaculación precoz: qué es, causas y cuándo consultar",
    cat: "salud-sexual-masculina",
    excerpt:
      "Qué se entiende por eyaculación precoz, qué factores pueden influir y cuándo buscar ayuda profesional.",
    reading: 15,
    sections: [
      ["Qué es", "La eyaculación precoz se define por una eyaculación que ocurre antes de lo deseado y genera malestar. La experiencia es individual."],
      ["Causas", "Pueden influir factores psicológicos, hormonales, neurológicos o relacionados con la salud general. La evaluación profesional ayuda a orientar el abordaje."],
      ["Cuándo consultar", "Consulta si el problema es persistente o afecta a tu bienestar o al de tu pareja. Existen opciones de evaluación y tratamiento."],
    ],
  },
  {
    slug: "no-puedo-mantener-la-ereccion",
    title: "No puedo mantener la erección: posibles causas y siguientes pasos",
    cat: "salud-sexual-masculina",
    excerpt:
      "Posibles causas de la dificultad para mantener la erección y pasos útiles para abordarlo.",
    reading: 13,
    sections: [
      ["No es un diagnóstico", "Un episodio aislado no define un problema de salud. La persistencia y el contexto son importantes."],
      ["Posibles factores", "Estrés, cansancio, medicamentos, factores vasculares y otros elementos pueden influir. La valoración profesional permite orientar el estudio."],
      ["Siguientes pasos", "Revisa tus hábitos, evita la automedicación y consulta si el problema persiste o se acompaña de otros síntomas."],
    ],
  },
  {
    slug: "como-mejorar-la-ereccion",
    title: "Cómo mejorar la erección: hábitos y factores que influyen",
    cat: "bienestar",
    excerpt:
      "Hábitos de estilo de vida que pueden contribuir a la salud sexual masculina y cuándo consultar.",
    reading: 11,
    sections: [
      ["Hábitos", "La actividad física, el descanso, una alimentación equilibrada y la reducción del estrés forman parte de un enfoque saludable."],
      ["Salud cardiovascular", "El flujo sanguíneo es clave en la respuesta eréctil. Controlar factores de riesgo cardiovascular es importante."],
      ["Expectativas", "Los cambios requieren tiempo y no sustituyen la atención profesional cuando existe un problema persistente."],
    ],
  },
  {
    slug: "problemas-de-ereccion-a-los-50",
    title: "Problemas de erección a los 50: qué cambia y cuándo consultar",
    cat: "salud-sexual-masculina",
    excerpt:
      "Cambios asociados a la edad, factores de riesgo y recomendaciones para consultar.",
    reading: 12,
    sections: [
      ["Cambios con la edad", "Con la edad pueden cambiar la respuesta sexual, el tiempo de recuperación y otros factores. No todas las dificultades son inevitables ni deben normalizarse sin valoración."],
      ["Factores de riesgo", "La salud cardiovascular, los medicamentos y los hábitos influyen. Una revisión profesional puede ayudar a identificar causas tratables."],
      ["Cuándo consultar", "Consulta si el problema persiste o afecta a tu bienestar. La atención temprana permite valorar opciones."],
    ],
  },
  {
    slug: "testosterona-baja-en-hombres",
    title: "Testosterona baja en hombres: señales, diagnóstico y tratamiento",
    cat: "hormonas",
    excerpt:
      "Qué es la testosterona baja, cómo se diagnostica y por qué no debe autotratarse.",
    reading: 16,
    sections: [
      ["Qué es", "La testosterona es una hormona con funciones relevantes en el organismo. La deficiencia debe diagnosticarse con una valoración clínica y analítica adecuada."],
      ["Diagnóstico", "Los síntomas por sí solos no confirman una deficiencia. Se requieren pruebas y contexto clínico."],
      ["Tratamiento", "El tratamiento, cuando está indicado, debe supervisarse por un profesional. La automedicación puede ser peligrosa."],
    ],
  },
  {
    slug: "mejor-viagra-generico",
    title: "¿Cuál es el mejor Viagra genérico? Qué comparar antes de elegir",
    cat: "guias-de-productos",
    excerpt:
      "Cómo comparar presentaciones genéricas con sildenafilo sin caer en afirmaciones simplistas.",
    reading: 10,
    sections: [
      ["No existe una respuesta universal", "La mejor opción depende de la valoración clínica y de las circunstancias de cada persona. Las comparaciones de precio o concentración no bastan."],
      ["Qué comparar", "Composición, fabricante, presentación, condiciones de dispensación y seguridad son aspectos relevantes."],
      ["Uso responsable", "No compres medicamentos sujetos a prescripción sin la intervención de un profesional sanitario."],
    ],
  },
  {
    slug: "sildenafilo-efectos-secundarios",
    title: "Efectos secundarios del sildenafilo: cuáles son y cuándo consultar",
    cat: "sildenafilo",
    excerpt:
      "Efectos adversos frecuentes, señales de alerta y precauciones importantes del sildenafilo.",
    reading: 11,
    sections: [
      ["Efectos frecuentes", "Pueden aparecer cefalea, rubefacción, congestión nasal o molestias digestivas. La intensidad varía entre personas."],
      ["Señales de alerta", "Busca atención médica urgente si aparece dolor torácico, dificultad respiratoria, pérdida de visión o una erección prolongada y dolorosa."],
      ["Interacciones", "No combinar con nitratos. Revisa todos los medicamentos con un profesional sanitario."],
    ],
  },
];

const faqs = [
  ["¿Qué es una parafarmacia?", "Una parafarmacia es un establecimiento que comercializa productos de libre acceso que no requieren prescripción médica. A diferencia de una farmacia, no dispensa medicamentos sujetos a prescripción.", "general"],
  ["¿Cómo funciona el pago contra reembolso?", "Con el pago contra reembolso, abonas el importe del pedido al transportista en el momento de la entrega, en efectivo o con tarjeta según el repartidor. No se realiza ningún cargo por adelantado.", "pagos"],
  ["¿Cuánto tarda la entrega?", "El plazo orientativo es de 24 a 48 horas laborables desde la confirmación del pedido en la Península. Las islas y Ceuta y Melilla pueden tener plazos diferentes. Consulta la configuración de envíos vigente.", "envios"],
  ["¿Puedo devolver un producto?", "Sí. Dispone de 14 días naturales desde la recepción para ejercer el derecho de desistimiento, conforme al artículo 102 del Real Decreto Legislativo 1/2007 (TRLGDCU). El producto debe estar en su estado original y sin abrir.", "devoluciones"],
  ["¿Los productos son originales y seguros?", "El catálogo identifica fabricante, composición y formato. No se comercializan medicamentos sujetos a prescripción. La información publicada tiene carácter informativo y no sustituye la valoración de un profesional sanitario.", "productos"],
  ["¿Necesito cuenta para hacer un pedido?", "No. Los pedidos se realizan como invitado: solo necesitas nombre, teléfono, correo electrónico y dirección de entrega.", "pedidos"],
  ["¿Cuáles son los gastos de envío?", "Los gastos de envío se calculan según el destino y el método seleccionado. La configuración puede incluir envío gratuito a partir de un importe determinado. El importe se muestra antes de confirmar.", "envios"],
  ["¿Qué diferencia hay entre parafarmacia y farmacia?", "La farmacia dispensa medicamentos, incluidos los sujetos a prescripción, bajo la supervisión de un farmacéutico titulado. La parafarmacia comercializa productos de libre acceso.", "general"],
  ["¿Cómo están protegidos mis datos personales?", "Los datos se tratan conforme al RGPD y la LOPDGDD. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a saludonnet@saludonnet24.es.", "privacidad"],
  ["¿Necesito crear una cuenta para comprar?", "No. Puedes completar el pedido como invitado. Solo necesitas introducir tu dirección de entrega y un teléfono de contacto para coordinar la entrega.", "pedidos"],
  ["¿Cuánto tarda el envío?", "El plazo orientativo es de 24 horas laborables en la Península, con posibles variaciones en islas y Ceuta y Melilla. Consulta la configuración de envíos vigente.", "envios"],
  ["¿Es seguro comprar en Saludonnet?", "La tienda utiliza conexión cifrada y aplica medidas de seguridad para proteger los datos. No se almacenan datos de tarjeta porque el método inicial es el pago contra reembolso.", "seguridad"],
  ["¿Qué tipo de productos venden?", "El catálogo incluye productos de parafarmacia de libre acceso. Los productos sujetos a prescripción se muestran únicamente con finalidad informativa y no se habilitan para la venta online.", "productos"],
  ["¿Tienes una pregunta que no aparece aquí?", "Escríbenos a saludonnet@saludonnet24.es y te respondemos en un plazo de 24-48 h laborables. Incluye tu número de pedido si la consulta está relacionada con un pedido en curso.", "general"],
];

const blogProductLinks = {
  "sildenafilo": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg"],
  "viagra": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg"],
  "tadalafilo": ["/parafarmacia/cialis-generico/vidalista-20-mg", "Vidalista 20 mg"],
  "comparativas": ["/parafarmacia/cialis-generico/vidalista-20-mg", "Vidalista 20 mg"],
  "kamagra": ["/parafarmacia/kamagra/kamagra-oral-jelly", "Kamagra Oral Jelly"],
  "dapoxetina": ["/parafarmacia/kamagra/super-kamagra", "Super Kamagra"],
  "guias-de-productos": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg"],
  "tratamientos": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg"],
  "salud-sexual-masculina": ["/parafarmacia", "catálogo de parafarmacia"],
  "bienestar": ["/parafarmacia", "catálogo de parafarmacia"],
  "hormonas": ["/parafarmacia", "catálogo de parafarmacia"],
};

const longFormProfiles = {
  "disfuncion-erectil": {
    focus: "la dificultad persistente para conseguir o mantener una erección",
    audience: "una persona que quiere entender el problema sin sacar conclusiones precipitadas",
    question: "si los episodios aparecen solo en determinadas circunstancias o también cuando existe deseo y tranquilidad",
    check: "la duración del problema, los medicamentos habituales, el descanso, el consumo de tabaco y alcohol y la salud cardiovascular",
    action: "anotar cuándo ocurre, qué factores estaban presentes y qué preguntas conviene llevar a una consulta",
    caution: "un episodio aislado no permite establecer un diagnóstico ni justifica iniciar un tratamiento por cuenta propia",
    terms: ["causas vasculares", "factores psicológicos", "medicamentos", "hábitos", "valoración clínica", "comunicación de pareja"],
  },
  "que-es-sildenafilo": {
    focus: "el sildenafilo como principio activo y la información que debe revisarse antes de considerarlo",
    audience: "una persona que busca una explicación clara sobre el mecanismo, las presentaciones y la seguridad",
    question: "qué otros medicamentos toma la persona y si existen antecedentes cardiovasculares, visuales o de presión arterial",
    check: "el principio activo, la concentración, el fabricante, la presentación y las condiciones legales de dispensación",
    action: "preparar una lista completa de medicamentos y consultar a un médico o farmacéutico",
    caution: "no se debe interpretar una ficha de catálogo como una pauta, una prescripción o una garantía de resultado",
    terms: ["inhibidores de la PDE5", "estimulación sexual", "interacciones", "nitratos", "efectos adversos", "uso responsable"],
  },
  "tadalafilo": {
    focus: "el tadalafilo y las variables que un profesional revisa cuando se estudia su posible uso",
    audience: "una persona que quiere diferenciar el principio activo de una marca o de una promesa comercial",
    question: "qué objetivo se busca, qué antecedentes existen y si la persona usa medicación para el corazón o la presión",
    check: "la composición, la concentración, el fabricante, las advertencias y la procedencia de la información",
    action: "comparar datos verificables y llevar las dudas a una consulta sanitaria individual",
    caution: "la duración orientativa no significa que el efecto sea continuo ni que pueda tomarse sin supervisión",
    terms: ["respuesta individual", "estimulación sexual", "contraindicaciones", "interacciones", "salud cardiovascular", "seguimiento"],
  },
  "sildenafilo-vs-tadalafilo": {
    focus: "la comparación responsable entre sildenafilo y tadalafilo sin convertirla en una elección automática",
    audience: "una persona que necesita ordenar diferencias de principio activo, duración y contexto de uso",
    question: "qué diferencia práctica busca la persona y qué factores clínicos podrían hacer preferible una opción u otra",
    check: "la dosis indicada, las interacciones, el tiempo previsto, la tolerancia y las condiciones de dispensación",
    action: "hacer una tabla de preguntas para el profesional en lugar de elegir por la concentración o el precio",
    caution: "una comparación general no puede sustituir una historia clínica ni confirmar que un producto sea adecuado",
    terms: ["familia farmacológica", "inicio orientativo", "duración orientativa", "tolerancia", "medicación concomitante", "decisión clínica"],
  },
  "cialis-vs-viagra": {
    focus: "las diferencias entre las marcas Cialis y Viagra y sus principios activos correspondientes",
    audience: "una persona que encuentra resultados comerciales distintos y necesita separar marca, principio activo y formato",
    question: "si la búsqueda se refiere a una marca, a un principio activo o a una presentación concreta",
    check: "la denominación, el principio activo, la concentración, el fabricante y la autorización aplicable",
    action: "leer la ficha técnica correspondiente y consultar antes de cambiar de una opción a otra",
    caution: "ni el nombre de una marca ni una concentración mayor demuestran que sea la mejor opción para una persona",
    terms: ["marca comercial", "sildenafilo", "tadalafilo", "presentación", "trazabilidad", "consulta profesional"],
  },
  "que-es-dapoxetina": {
    focus: "la dapoxetina y el abordaje prudente de la eyaculación precoz",
    audience: "una persona que quiere comprender el problema sin reducirlo a una única causa o solución",
    question: "desde cuándo ocurre, en qué situaciones aparece, cuánto malestar genera y qué expectativas tiene la pareja",
    check: "otros medicamentos, antecedentes de salud mental y cardiovascular, consumo de alcohol y síntomas asociados",
    action: "hablar con un profesional y considerar también educación sexual, comunicación y técnicas conductuales",
    caution: "no se debe combinar medicación ni utilizar productos adquiridos sin trazabilidad para resolver una preocupación íntima",
    terms: ["eyaculación precoz", "factores psicológicos", "factores físicos", "comunicación", "interacciones", "seguimiento"],
  },
  "kamagra-guia": {
    focus: "las comprobaciones de seguridad, trazabilidad y legalidad relacionadas con la denominación Kamagra",
    audience: "una persona que encuentra ofertas online y necesita reconocer señales de riesgo",
    question: "quién fabrica el producto, qué contiene realmente, cómo se ha conservado y qué canal lo dispensa",
    check: "el envase, el lote, la composición, el idioma, la autorización y la posibilidad de obtener asesoramiento profesional",
    action: "evitar compras impulsivas y buscar un canal sanitario autorizado cuando exista una necesidad de tratamiento",
    caution: "una fotografía, una reseña o un precio bajo no prueban autenticidad, calidad, seguridad ni legalidad",
    terms: ["trazabilidad", "falsificación", "canal autorizado", "composición", "conservación", "riesgo de compra online"],
  },
  "cenforce-100-150-200": {
    focus: "la comparación informativa de las concentraciones Cenforce 100, 150 y 200 mg",
    audience: "una persona que observa varias presentaciones y puede confundir concentración con conveniencia",
    question: "qué presentación ha indicado el profesional y si la persona entiende las diferencias entre concentración y cantidad",
    check: "el principio activo, la concentración por unidad, el número de unidades, el fabricante y la dispensación",
    action: "comparar únicamente los datos objetivos de las fichas y confirmar la opción con un profesional",
    caution: "una concentración superior no debe interpretarse como una recomendación ni como una mejora automática",
    terms: ["concentración", "cantidad por unidad", "presentación", "principio activo", "tolerancia", "supervisión"],
  },
  "vidalista-20-40-60-80": {
    focus: "la forma responsable de comparar las presentaciones Vidalista de 20, 40, 60 y 80 mg",
    audience: "una persona que necesita entender una gama de productos sin asumir que más miligramos es mejor",
    question: "qué presentación figura en la indicación profesional y qué información falta antes de comparar",
    check: "la concentración, el número de unidades, el fabricante, las advertencias y el canal de compra",
    action: "usar una lista de comprobación y consultar cualquier cambio de presentación antes de realizarlo",
    caution: "las concentraciones del catálogo no constituyen una escala de recomendación ni una pauta terapéutica",
    terms: ["tadalafilo", "concentración", "formato", "presentación", "interacciones", "revisión sanitaria"],
  },
  "salud-sexual-masculina": {
    focus: "la salud sexual masculina como parte del bienestar físico, emocional y relacional",
    audience: "una persona que quiere cuidar sus hábitos y reconocer cuándo necesita orientación",
    question: "qué cambio preocupa, desde cuándo ocurre, cómo afecta al bienestar y qué factores de salud pueden relacionarse",
    check: "actividad física, sueño, estrés, tabaco, alcohol, medicación, salud cardiovascular y comunicación",
    action: "establecer objetivos pequeños, registrar cambios y pedir ayuda cuando los síntomas persisten",
    caution: "los hábitos saludables ayudan al bienestar, pero no sustituyen un diagnóstico ni garantizan resolver un síntoma",
    terms: ["prevención", "hábitos", "salud cardiovascular", "sueño", "estrés", "consulta"],
  },
};

const longFormAngles = [
  "Cómo empezar a ordenar la información",
  "Qué preguntas ayudan a describir la situación",
  "Factores físicos que conviene revisar",
  "Medicamentos, suplementos y posibles interacciones",
  "Hábitos cotidianos y bienestar general",
  "La importancia del contexto emocional",
  "Cómo leer una ficha de producto",
  "Qué significa comparar presentaciones",
];

function buildLongFormContent(post, profile) {
  const sections = longFormAngles.map((heading, index) => {
    const term = profile.terms[index % profile.terms.length];
    const nextTerm = profile.terms[(index + 1) % profile.terms.length];
    return `
      <h2>${heading}</h2>
      <p>${post.title} debe entenderse dentro de un contexto individual. Cuando una persona investiga ${profile.focus}, lo más útil es comenzar por describir la situación con palabras concretas, sin asumir que una búsqueda rápida ofrece un diagnóstico. El término ${term} puede ser relevante, pero solo adquiere sentido cuando se relaciona con antecedentes, síntomas, objetivos y medicamentos. La información general sirve para preparar preguntas y reconocer qué datos faltan; no sirve para sustituir una evaluación profesional.</p>
      <p>Una conversación útil puede partir de esta pregunta: ${profile.question}. También conviene separar lo que la persona ha observado de lo que ha leído en una página, una publicidad o una experiencia ajena. La evolución en el tiempo, la frecuencia, las circunstancias y el impacto emocional aportan más contexto que una etiqueta aislada. Si existen cambios repentinos, dolor, malestar importante u otros síntomas, la prioridad es buscar orientación sanitaria y no continuar probando alternativas sin supervisión.</p>
      <p>Al revisar la información, comprueba ${profile.check}. Es importante distinguir entre una marca, un principio activo, una concentración y una presentación, porque no son conceptos intercambiables. También conviene confirmar que los datos proceden de una fuente identificable y que el producto mantiene una trazabilidad razonable. En un catálogo informativo como el de Saludonnet, la composición y el formato ayudan a organizar la consulta, pero no determinan por sí solos qué puede utilizar una persona.</p>
      <p>Una forma práctica de avanzar consiste en ${profile.action}. Puede ayudar anotar preguntas, tratamientos actuales, alergias conocidas y antecedentes relevantes. Ese registro facilita que la consulta sea más precisa y evita olvidar información importante por vergüenza o falta de tiempo. El objetivo no es llegar a una conclusión antes de hablar con un profesional, sino explicar mejor lo que ocurre y participar de forma informada en las decisiones. El seguimiento permite revisar si la orientación recibida sigue siendo adecuada.</p>
      <p>En este tema también es importante recordar que ${profile.caution}. No mezcles productos con el mismo objetivo, no compartas medicación y no cambies una dosis o una pauta por consejo de una reseña. La presencia de ${nextTerm} puede modificar la interpretación de una situación, por lo que las decisiones deben considerar el conjunto de la salud y no solo el resultado que se busca. La prudencia, la privacidad y la comunicación clara son parte de una buena decisión.</p>
    `;
  }).join("");

  return `
    <p class="lead">${post.excerpt}</p>
    <p>Esta guía amplia de <a href="/">Saludonnet</a> está pensada para ${profile.audience}. Su objetivo es ofrecer un marco de lectura claro, con preguntas que ayuden a preparar una consulta y con criterios para distinguir información verificable de promesas comerciales. No contiene una prescripción ni pretende decidir por cada lector.</p>
    ${sections}
    <h2>Conclusión: una decisión informada necesita contexto</h2>
    <p>La mejor manera de abordar ${profile.focus} es combinar información comprensible con una valoración individual. Revisa los datos objetivos, conserva las preguntas que hayan quedado pendientes y consulta cuando el problema persista, empeore o genere preocupación. Una respuesta responsable no promete resultados universales: explica los límites, reconoce las diferencias entre personas y señala cuándo es necesario acudir a un profesional sanitario.</p>
    <p>Si consultas una presentación del catálogo, utiliza la ficha únicamente para comprobar composición, fabricante, formato y disponibilidad informativa. La decisión sobre un tratamiento corresponde a un profesional que conozca tu situación. Mantener una comunicación abierta, proteger los datos personales y evitar productos sin procedencia clara ayuda a reducir riesgos y a tomar decisiones más razonadas.</p>
    <h2>Fuentes oficiales para ampliar la consulta</h2>
    <p>Para contrastar la información sobre medicamentos y sus condiciones de uso, consulta la base oficial <a href="https://cima.aemps.es/cima/publico/home.html">CIMA de la AEMPS</a> y la información pública de medicamentos de la <a href="https://www.ema.europa.eu/en/medicines">Agencia Europea de Medicamentos</a>. Estas fuentes no sustituyen una consulta profesional y sus fichas deben interpretarse según el producto y el país correspondiente.</p>
  `;
}

const emailTemplates = [
  {
    key: "order-confirmation",
    name: "Confirmación de pedido",
    subject: "Pedido {{orderNumber}} confirmado · Saludonnet",
    html: "<h1>Gracias por tu pedido, {{firstName}}</h1><p>Tu pedido <strong>{{orderNumber}}</strong> ha sido confirmado por un importe de {{total}}.</p><p>Nuestro equipo se pondrá en contacto contigo.</p>",
  },
  {
    key: "order-status-update",
    name: "Actualización de estado",
    subject: "Tu pedido {{orderNumber}} está {{status}} · Saludonnet",
    html: "<h1>Tu pedido avanza</h1><p>El pedido <strong>{{orderNumber}}</strong> ha pasado al estado <strong>{{status}}</strong>.</p>",
  },
  {
    key: "contact-message",
    name: "Confirmación de contacto",
    subject: "Hemos recibido tu mensaje · Saludonnet",
    html: "<h1>Gracias por escribirnos, {{name}}</h1><p>Responderemos a tu consulta en un plazo de 24-48 h laborables.</p>",
  },
  {
    key: "newsletter-welcome",
    name: "Bienvenida a la newsletter",
    subject: "Bienvenido/a a Saludonnet",
    html: "<h1>Gracias por suscribirte</h1><p>Recibirás novedades y guías de bienestar. Puedes darte de baja cuando quieras.</p>",
  },
  {
    key: "admin-new-order",
    name: "Nuevo pedido (equipo)",
    subject: "Nuevo pedido {{orderNumber}} · {{total}}",
    html: "<div style=\"font-family:Arial,sans-serif;color:#102734;max-width:720px;margin:auto\"><h1 style=\"color:#071d2a\">Nuevo pedido {{orderNumber}}</h1><p>Pedido listo para preparar y entregar.</p><h2>Cliente</h2><p><strong>{{customerName}}</strong><br>Email: {{customerEmail}}<br>Teléfono: {{customerPhone}}</p><h2>Dirección de entrega</h2><p>{{shippingAddress}}</p><h2>Productos</h2><table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"padding:8px;text-align:left;border-bottom:2px solid #071d2a\">Producto</th><th style=\"padding:8px;border-bottom:2px solid #071d2a\">Cantidad</th><th style=\"padding:8px;text-align:right;border-bottom:2px solid #071d2a\">Importe</th></tr></thead><tbody>{{itemsHtml}}</tbody></table><p style=\"text-align:right\">Subtotal: {{subtotal}}<br>Envío: {{shipping}}<br>Descuento: {{discount}}<br><strong>Total: {{total}}</strong></p><p><strong>Pago:</strong> {{paymentMethod}}<br><strong>Notas:</strong> {{notes}}</p></div>",
  },
];

const permissions = [
  ["dashboard.view", "Ver dashboard"],
  ["products.read", "Ver productos"],
  ["products.write", "Crear y editar productos"],
  ["products.delete", "Eliminar productos"],
  ["orders.read", "Ver pedidos"],
  ["orders.write", "Gestionar pedidos"],
  ["customers.read", "Ver clientes"],
  ["customers.write", "Gestionar clientes"],
  ["categories.write", "Gestionar categorías"],
  ["blog.write", "Gestionar blog"],
  ["media.write", "Gestionar medios"],
  ["settings.write", "Gestionar ajustes"],
  ["payments.write", "Gestionar pagos"],
  ["shipping.write", "Gestionar envíos"],
  ["users.write", "Gestionar usuarios y roles"],
  ["audit.read", "Ver auditoría"],
  ["emails.write", "Gestionar emails"],
  ["contacts.read", "Ver mensajes de contacto"],
];

const rolePermissions = {
  SUPER_ADMIN: permissions.map(([key]) => key),
  MANAGER: [
    "dashboard.view", "products.read", "products.write", "products.delete", "orders.read", "orders.write",
    "customers.read", "customers.write", "categories.write", "media.write", "shipping.write", "payments.write",
    "contacts.read",
  ],
  EDITOR: ["dashboard.view", "products.read", "blog.write", "media.write", "categories.write", "settings.write"],
  SUPPORT: ["dashboard.view", "orders.read", "orders.write", "customers.read", "contacts.read"],
};

async function main() {
  console.log("Seeding Saludonnet…");

  for (const [slug, name, position] of blogCategories) {
    await prisma.blogCategory.upsert({
      where: { slug },
      update: { name, position },
      create: { slug, name, position },
    });
  }

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  for (const product of products) {
    const category = await prisma.category.findUnique({ where: { slug: product.category } });
    const secondaryCategory = product.secondaryCategory
      ? await prisma.category.findUnique({ where: { slug: product.secondaryCategory } })
      : null;
    if (!category) throw new Error(`Missing category ${product.category}`);

    const data = {
      name: product.name,
      slug: product.slug,
      categoryId: category.id,
      secondaryCategoryId: secondaryCategory?.id ?? null,
      sku: product.sku,
      shortDescription: product.shortDescription,
      description: product.description,
      longDescription: longDescription(product.name, product.ingredients, product.manufacturer, product.format),
      ingredients: product.ingredients,
      concentration: product.concentration,
      format: product.format,
      manufacturer: product.manufacturer,
       prescriptionRequired: process.env.ENABLE_ALL_PRODUCT_SALES === "true" ? false : !product.saleEnabled,
       saleEnabled: process.env.ENABLE_ALL_PRODUCT_SALES === "true" ? true : Boolean(product.saleEnabled),
      status: product.status ?? "ACTIVE",
      visibility: "PUBLIC",
      featured: Boolean(product.featured),
      badge: product.badge ?? null,
      seoTitle: product.seoTitle,
      seoDescription: product.seoDescription,
      canonicalUrl: `/parafarmacia/${product.category}/${product.slug}`,
    };

    const saved = await prisma.product.upsert({
      where: { slug: product.slug },
      update: data,
      create: data,
    });

    await prisma.productImage.deleteMany({ where: { productId: saved.id } });
    await prisma.productImage.create({
      data: { productId: saved.id, url: product.image, alt: product.name, position: 0, width: 800, height: 800 },
    });

    await prisma.productAttribute.deleteMany({ where: { productId: saved.id } });
    for (let i = 0; i < product.attributes.length; i++) {
      const [name, value] = product.attributes[i];
      await prisma.productAttribute.create({ data: { productId: saved.id, name, value, position: i } });
    }

    for (const variant of product.variants) {
      const v = await prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: {
          productId: saved.id,
          name: variant.name,
          price: variant.price,
          compareAtPrice: variant.compareAtPrice ?? null,
          stock: variant.stock,
          stockStatus: variant.stock > 0 ? "IN_STOCK" : "OUT_OF_STOCK",
          units: variant.units,
          isDefault: Boolean(variant.isDefault),
          position: variant.position,
          active: true,
        },
        create: {
          productId: saved.id,
          name: variant.name,
          sku: variant.sku,
          price: variant.price,
          compareAtPrice: variant.compareAtPrice ?? null,
          stock: variant.stock,
          stockStatus: variant.stock > 0 ? "IN_STOCK" : "OUT_OF_STOCK",
          units: variant.units,
          isDefault: Boolean(variant.isDefault),
          position: variant.position,
          active: true,
        },
      });
      await prisma.inventory.upsert({
        where: { variantId: v.id },
        update: { quantity: variant.stock, lowStockThreshold: 5 },
        create: { variantId: v.id, quantity: variant.stock, lowStockThreshold: 5 },
      });
    }
  }

  // Related products
  for (const product of products) {
    if (!product.related?.length) continue;
    const source = await prisma.product.findUnique({ where: { slug: product.slug } });
    if (!source) continue;
    await prisma.relatedProduct.deleteMany({ where: { productId: source.id } });
    for (let i = 0; i < product.related.length; i++) {
      const rel = await prisma.product.findUnique({ where: { slug: product.related[i] } });
      if (rel) {
        await prisma.relatedProduct.create({
          data: { productId: source.id, relatedProductId: rel.id, position: i },
        });
      }
    }
  }

  for (const [question, answer, category] of faqs) {
    const existing = await prisma.faq.findFirst({ where: { question } });
    if (existing) {
      await prisma.faq.update({ where: { id: existing.id }, data: { answer, category } });
    } else {
      await prisma.faq.create({ data: { question, answer, category, position: faqs.indexOf(faqs.find((f) => f[0] === question)) } });
    }
  }

  for (let i = 0; i < blogSeed.length; i++) {
    const post = blogSeed[i];
    const cat = await prisma.blogCategory.findUnique({ where: { slug: post.cat } });
    const [productPath, productLabel] = blogProductLinks[post.cat] ?? ["/parafarmacia", "catálogo de parafarmacia"];
    const longForm = longFormProfiles[post.slug];
    const articleBody = longForm
      ? buildLongFormContent(post, longForm)
      : `
        <p class="lead">${post.excerpt}</p>
        <p>Esta guía de <a href="/">Saludonnet</a> explica el tema con un enfoque divulgativo y práctico. La información ayuda a preparar una conversación informada, pero no sustituye una valoración sanitaria individual.</p>
        ${post.sections.map(([heading, body]) => `<h2>${heading}</h2><p>${body}</p>`).join("")}
      `;
    const content = `
      ${articleBody}
      <h2>Cómo utilizar esta información</h2>
      <p>Utiliza esta explicación para identificar tus dudas, revisar la información disponible y decidir cuándo conviene solicitar orientación profesional. Si quieres consultar una referencia relacionada, puedes revisar <a href="${productPath}">${productLabel}</a> y comprobar su composición, formato, fabricante y presentación sin asumir que la ficha sustituye una indicación médica.</p>
      <p>En <a href="/">Saludonnet</a> organizamos el contenido por temas y categorías para que puedas contrastar los datos con calma. No compartas medicamentos, no combines tratamientos por iniciativa propia y consulta siempre si tienes otros problemas de salud o tomas medicación.</p>
      <div class="notice"><strong>Aviso importante:</strong> esta información tiene carácter divulgativo y no sustituye el diagnóstico, consejo o tratamiento de un profesional sanitario. No inicies, cambies ni suspendas un tratamiento sin supervisión.</div>
    `;
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content,
        categoryId: cat?.id,
        image: `/images/blog/${post.slug}.svg`,
        readingTime: post.reading,
        status: "PUBLISHED",
        featured: Boolean(post.featured),
        publishedAt: new Date(Date.UTC(2026, 0, 10 + i)),
        seoTitle: `${post.title} | Saludonnet`,
        seoDescription: post.excerpt,
        canonicalUrl: `/consejos/${post.slug}`,
      },
      create: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content,
        categoryId: cat?.id,
        image: `/images/blog/${post.slug}.svg`,
        readingTime: post.reading,
        status: "PUBLISHED",
        featured: Boolean(post.featured),
        publishedAt: new Date(Date.UTC(2026, 0, 10 + i)),
        seoTitle: `${post.title} | Saludonnet`,
        seoDescription: post.excerpt,
        canonicalUrl: `/consejos/${post.slug}`,
      },
    });
  }

  const settings = {
    "site.name": ["Saludonnet", "general", "Nombre del sitio", "text"],
    "site.tagline": ["Tu parafarmacia. Productos e información en un solo lugar.", "general", "Tagline", "text"],
    "site.description": [
      "Catálogo informativo de parafarmacia y salud sexual masculina. Consulta composición, presentaciones, fabricante y disponibilidad.",
      "general",
      "Descripción",
      "textarea",
    ],
    "site.email": ["saludonnet@saludonnet24.es", "contact", "Email de contacto", "text"],
    "site.phone": ["", "contact", "Teléfono", "text"],
    "site.address": ["España", "contact", "Dirección", "text"],
    "site.announcement": [
      "Pago contra reembolso · Entrega en 24 h · Sin tarjeta bancaria",
      "general",
      "Barra de anuncios",
      "text",
    ],
    "site.announcementEnabled": [true, "general", "Mostrar barra de anuncios", "boolean"],
    "site.heroKicker": ["Catálogo actualizado", "homepage", "Kicker del hero", "text"],
    "site.heroTitle": ["Saludonnet: tu parafarmacia online.", "homepage", "Título del hero", "text"],
    "site.heroAccent": ["Información clara sobre salud sexual masculina.", "homepage", "Título destacado", "text"],
    "site.heroText": [
      "Consulta productos de parafarmacia, composición, concentraciones, fabricantes y presentaciones de sildenafilo, tadalafilo, Kamagra y dapoxetina. Información responsable para España.",
      "homepage",
      "Texto del hero",
      "textarea",
    ],
    "site.shippingMessage": ["Envío gratuito en la Península", "shipping", "Mensaje de envío", "text"],
    "site.legalName": ["Saludonnet — Proyecto de demostración", "legal", "Nombre legal", "text"],
    "site.legalNif": ["No disponible (demo)", "legal", "NIF/CIF", "text"],
    "site.social.instagram": ["#", "social", "Instagram", "url"],
    "site.social.facebook": ["#", "social", "Facebook", "url"],
    "site.social.x": ["#", "social", "X / Twitter", "url"],
    "site.newsletterTitle": ["Sé el primero en conocer nuestras ofertas y novedades.", "homepage", "Título newsletter", "text"],
    "site.newsletterText": [
      "Suscríbete para recibir alertas de precio y consejos de bienestar. Sin spam, puedes darte de baja cuando quieras.",
      "homepage",
      "Texto newsletter",
      "textarea",
    ],
    "seo.title": ["Saludonnet | Parafarmacia online y salud sexual masculina", "seo", "Meta título", "text"],
    "seo.description": [
      "Saludonnet es una parafarmacia online en España con productos e información responsable sobre salud sexual masculina, sildenafilo, tadalafilo, Kamagra y dapoxetina.",
      "seo",
      "Meta descripción",
      "textarea",
    ],
    "seo.robots": ["index, follow", "seo", "Robots", "text"],
    "seo.canonical": ["https://www.saludonnet24.es", "seo", "URL canónica", "url"],
    "email.provider": ["outbox", "email", "Proveedor de email", "select"],
    "email.from": ["Saludonnet <saludonnet@saludonnet24.es>", "email", "Remitente", "text"],
    "shipping.freeThreshold": ["0", "shipping", "Umbral de envío gratuito", "number"],
    "shipping.estimatedDelivery": ["24-48 h laborables", "shipping", "Plazo estimado", "text"],
    "shipping.returnsDays": ["14", "shipping", "Días de devolución", "number"],
    "commerce.enabled": [true, "commerce", "Activar compra de productos permitidos", "boolean"],
    "commerce.allowRegulatedSale": [process.env.ENABLE_ALL_PRODUCT_SALES === "true", "commerce", "Permitir venta regulada autorizada", "boolean"],
    "commerce.regulatedMessage": [
      "Producto sujeto a prescripción. La ficha se ofrece únicamente con finalidad informativa; no se habilita la venta online.",
      "commerce",
      "Mensaje para productos regulados",
      "textarea",
    ],
    "homepage.featuredTitle": ["Productos destacados de nuestro catálogo.", "homepage", "Título destacados", "text"],
    "homepage.featuredText": [
      "Consulta las referencias principales de Cenforce, Vidalista y Kamagra con su composición, presentación y disponibilidad.",
      "homepage",
      "Texto destacados",
      "textarea",
    ],
    "footer.legal": [
      "La información publicada en este sitio tiene carácter informativo y no sustituye el consejo de un médico, farmacéutico u otro profesional sanitario. La disponibilidad, dispensación y utilización de cada producto están sujetas a la normativa aplicable.",
      "footer",
      "Aviso legal del footer",
      "textarea",
    ],
  };
  for (const [key, [value, group, label, type]] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value, group, label, type },
      create: { key, value, group, label, type },
    });
  }

  for (const template of emailTemplates) {
    await prisma.emailTemplate.upsert({
      where: { key: template.key },
      update: template,
      create: template,
    });
  }

  const cod = await prisma.paymentMethod.upsert({
    where: { code: "cod" },
    update: {
      name: "Pago contra reembolso",
      description: "Paga en efectivo o con tarjeta al transportista cuando recibas tu pedido.",
      instructions: "No se realiza ningún cargo por adelantado. Prepara el importe exacto o consulta al repartidor si acepta tarjeta.",
      type: "COD",
      isActive: true,
      countries: ["ES"],
      minTotal: 0,
      fee: 0,
      position: 1,
    },
    create: {
      code: "cod",
      name: "Pago contra reembolso",
      description: "Paga en efectivo o con tarjeta al transportista cuando recibas tu pedido.",
      instructions: "No se realiza ningún cargo por adelantado. Prepara el importe exacto o consulta al repartidor si acepta tarjeta.",
      type: "COD",
      isActive: true,
      countries: ["ES"],
      minTotal: 0,
      fee: 0,
      position: 1,
    },
  });

  const peninsula = await prisma.shippingZone.upsert({
    where: { id: "zone-peninsula" },
    update: { name: "Península", countries: ["ES"], regions: ["Península"], isActive: true },
    create: { id: "zone-peninsula", name: "Península", countries: ["ES"], regions: ["Península"], isActive: true },
  });
  const baleares = await prisma.shippingZone.upsert({
    where: { id: "zone-baleares" },
    update: { name: "Baleares", countries: ["ES"], regions: ["Baleares"], isActive: true },
    create: { id: "zone-baleares", name: "Baleares", countries: ["ES"], regions: ["Baleares"], isActive: true },
  });
  const canarias = await prisma.shippingZone.upsert({
    where: { id: "zone-canarias" },
    update: { name: "Canarias, Ceuta y Melilla", countries: ["ES"], regions: ["Canarias", "Ceuta", "Melilla"], isActive: true },
    create: { id: "zone-canarias", name: "Canarias, Ceuta y Melilla", countries: ["ES"], regions: ["Canarias", "Ceuta", "Melilla"], isActive: true },
  });

  const methods = [
    { zoneId: peninsula.id, code: "standard-peninsula", name: "Envío estándar", description: "Entrega en 24-48 h laborables en la Península.", price: "0.00", freeThreshold: "0.00", estimatedDelivery: "24-48 h laborables", position: 0 },
    { zoneId: baleares.id, code: "standard-baleares", name: "Envío a Baleares", description: "Entrega en 48-72 h laborables.", price: "5.95", freeThreshold: "60.00", estimatedDelivery: "48-72 h laborables", position: 0 },
    { zoneId: canarias.id, code: "standard-canarias", name: "Envío a Canarias, Ceuta y Melilla", description: "Entrega en 3-5 días laborables.", price: "12.95", freeThreshold: "90.00", estimatedDelivery: "3-5 días laborables", position: 0 },
  ];
  for (const method of methods) {
    await prisma.shippingMethod.upsert({
      where: { code: method.code },
      update: { ...method, isActive: true },
      create: { ...method, isActive: true },
    });
  }

  const permissionRows = {};
  for (const [key, label] of permissions) {
    permissionRows[key] = await prisma.permission.upsert({
      where: { key },
      update: { label },
      create: { key, label },
    });
  }

  for (const [roleName, keys] of Object.entries(rolePermissions)) {
    const role = await prisma.role.upsert({
      where: { name: roleName },
      update: { label: roleName.replaceAll("_", " "), isSystem: true },
      create: { name: roleName, label: roleName.replaceAll("_", " "), isSystem: true },
    });
    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    for (const key of keys) {
      await prisma.rolePermission.create({ data: { roleId: role.id, permissionId: permissionRows[key].id } });
    }
  }

  const superRole = await prisma.role.findUnique({ where: { name: "SUPER_ADMIN" } });
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "saludonnet@saludonnet24.es";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin123!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "Administrador Saludonnet", passwordHash },
    create: { email: adminEmail, name: "Administrador Saludonnet", passwordHash },
  });
  await prisma.adminUser.upsert({
    where: { userId: adminUser.id },
    update: { roleId: superRole.id, status: "ACTIVE" },
    create: { userId: adminUser.id, roleId: superRole.id, status: "ACTIVE" },
  });

  // Hide the discontinued wellness products while preserving historical order records.
  await prisma.product.updateMany({
    where: { slug: { in: ["vitamina-c", "omega-3", "magnesio"] } },
    data: { status: "ARCHIVED", visibility: "HIDDEN", saleEnabled: false },
  });
  await prisma.category.updateMany({
    where: { slug: "bienestar" },
    data: { showInNavigation: false, showInCatalog: false },
  });

  // Demo customers and orders (non-regulated products only)
  const demoCustomers = [
    ["lucia@example.com", "Lucía", "García", "+34 600 111 222", "Madrid"],
    ["javier@example.com", "Javier", "Martín", "+34 600 333 444", "Valencia"],
    ["ana@example.com", "Ana", "López", "+34 600 555 666", "Sevilla"],
  ];
  const customers = [];
  for (const [email, firstName, lastName, phone, city] of demoCustomers) {
    customers.push(await prisma.customer.upsert({
      where: { email },
      update: { firstName, lastName, phone },
      create: { email, firstName, lastName, phone },
    }));
  }
  const vitam = await prisma.product.findUnique({ where: { slug: "vitamina-c" }, include: { variants: true } });
  const omega = await prisma.product.findUnique({ where: { slug: "omega-3" }, include: { variants: true } });
  const mag = await prisma.product.findUnique({ where: { slug: "magnesio" }, include: { variants: true } });
  const demoOrders = vitam && omega && mag ? [
    { number: "MFA-2026-0001", status: "NEW", paymentStatus: "PENDING", shippingStatus: "PENDING", customer: 0, items: [[vitam, 0, 1]], total: "9.95" },
    { number: "MFA-2026-0002", status: "SHIPPED", paymentStatus: "PENDING", shippingStatus: "SHIPPED", customer: 1, items: [[omega, 0, 2]], total: "29.90" },
    { number: "MFA-2026-0003", status: "DELIVERED", paymentStatus: "PAID", shippingStatus: "DELIVERED", customer: 2, items: [[mag, 0, 1], [vitam, 0, 1]], total: "22.90" },
    { number: "MFA-2026-0004", status: "PROCESSING", paymentStatus: "PENDING", shippingStatus: "PREPARING", customer: 0, items: [[omega, 1, 1]], total: "24.95" },
  ] : [];
  for (const order of demoOrders) {
    const customer = customers[order.customer];
    const existing = await prisma.order.findUnique({ where: { orderNumber: order.number } });
    if (existing) continue;
    const orderItems = order.items.map(([product, variantIndex, qty]) => {
      const variant = product.variants[variantIndex];
      return {
        productId: product.id,
        variantId: variant.id,
        productName: product.name,
        variantName: variant.name,
        sku: variant.sku,
        unitPrice: variant.price,
        quantity: qty,
        total: Number(variant.price) * qty,
        productSnapshot: { name: product.name, variant: variant.name, sku: variant.sku, image: product.image },
      };
    });
    await prisma.order.create({
      data: {
        orderNumber: order.number,
        token: `demo-${order.number.toLowerCase()}`,
        type: "COMMERCE",
        status: order.status,
        paymentStatus: order.paymentStatus,
        shippingStatus: order.shippingStatus,
        customerId: customer.id,
        email: customer.email,
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: customer.phone,
        shippingLine1: "Calle de ejemplo 12",
        shippingPostalCode: "28001",
        shippingCity: "Madrid",
        shippingProvince: "Madrid",
        shippingCountry: "ES",
        subtotal: order.total,
        shippingTotal: 0,
        total: order.total,
        paymentMethodId: cod.id,
        items: { create: orderItems },
        history: {
          create: [
            { status: "NEW", note: "Pedido de demostración creado por el seed." },
            ...(order.status !== "NEW" ? [{ status: order.status, note: "Estado de demostración." }] : []),
          ],
        },
        transactions: {
          create: { paymentMethodId: cod.id, amount: order.total, status: order.paymentStatus, provider: "cod" },
        },
      },
    });
  }

  const mediaFiles = [
    ...products.map((p) => ({ filename: p.image.split("/").pop(), originalName: p.image.split("/").pop(), url: p.image, mimeType: "image/svg+xml", size: 4000, width: 800, height: 800, alt: p.name, folder: "products" })),
    ...blogSeed.map((p) => ({ filename: `${p.slug}.svg`, originalName: `${p.slug}.svg`, url: `/images/blog/${p.slug}.svg`, mimeType: "image/svg+xml", size: 3000, width: 1200, height: 800, alt: p.title, folder: "blog" })),
  ];
  for (const media of mediaFiles) {
    const existing = await prisma.media.findFirst({ where: { url: media.url } });
    if (!existing) await prisma.media.create({ data: media });
  }

  await prisma.auditLog.create({
    data: { action: "seed.run", entity: "system", metadata: { source: "prisma/seed.mjs", at: now.toISOString() } },
  });

  console.log(`Seed complete. Admin: ${adminEmail} / ${adminPassword}`);
  console.log(`Products: ${products.length}; blog posts: ${blogSeed.length}; FAQs: ${faqs.length}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

