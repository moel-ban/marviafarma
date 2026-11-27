import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const now = new Date();
const eur = (value) => Number(value).toFixed(2);

const categories = [
  {
    slug: "viagra-generico",
    name: "Viagra GenÃ©rico",
    description: "Productos con sildenafilo disponibles en diferentes concentraciones.",
    longDescription:
      "El Viagra genÃ©rico reÃºne los productos cuyo principio activo es el sildenafilo. En este catÃ¡logo puedes consultar las presentaciones Cenforce disponibles â€”100 mg, 150 mg, 200 mg y Cenforce Dâ€” con informaciÃ³n sobre composiciÃ³n, formato y disponibilidad.",
    position: 1,
    image: "/images/products/cenforce-100-mg.webp",
    seoTitle: "Viagra GenÃ©rico (Sildenafilo) en EspaÃ±a: precios y opciones | Meravia Farma",
    seoDescription:
      "Consulta las presentaciones Cenforce con sildenafilo 100, 150 y 200 mg, composiciÃ³n, formatos y disponibilidad informativa.",
  },
  {
    slug: "cialis-generico",
    name: "Cialis GenÃ©rico",
    description: "Productos con tadalafilo disponibles en diferentes concentraciones.",
    longDescription:
      "El Cialis genÃ©rico reÃºne los productos cuyo principio activo es el tadalafilo. Consulta las presentaciones Vidalista 20 mg, 40 mg, 60 mg y 80 mg, su fabricante, formato y disponibilidad.",
    position: 2,
    image: "/images/products/vidalista-20-mg.webp",
    seoTitle: "Cialis GenÃ©rico (Tadalafilo) en EspaÃ±a: precios y opciones | Meravia Farma",
    seoDescription:
      "Consulta las presentaciones Vidalista con tadalafilo 20, 40, 60 y 80 mg, composiciÃ³n, formatos y disponibilidad informativa.",
  },
  {
    slug: "kamagra",
    name: "KAMAGRA",
    description: "Presentaciones Kamagra, incluido el formato Oral Jelly.",
    longDescription:
      "Productos Kamagra disponibles en diferentes presentaciones, incluidos comprimidos y gel oral. Consulta principio activo, fabricante, formato y disponibilidad.",
    position: 3,
    image: "/images/products/kamagra-oral-jelly.webp",
    seoTitle: "Kamagra: presentaciones y informaciÃ³n | Meravia Farma",
    seoDescription:
      "Consulta las presentaciones Kamagra Oral Jelly y Super Kamagra, su composiciÃ³n, formato y disponibilidad informativa.",
  },
  {
    slug: "dapoxetina",
    name: "DAPOXETINA",
    description: "Productos que incluyen dapoxetina entre sus principios activos.",
    longDescription:
      "SelecciÃ³n de productos combinados que incluyen dapoxetina entre sus principios activos. Consulta la ficha de cada presentaciÃ³n para conocer su composiciÃ³n y disponibilidad.",
    position: 4,
    image: "/images/products/super-kamagra.webp",
    seoTitle: "Dapoxetina: productos y informaciÃ³n | Meravia Farma",
    seoDescription:
      "Consulta los productos que incluyen dapoxetina en su composiciÃ³n, con informaciÃ³n sobre formato y disponibilidad.",
  },
  {
    slug: "bienestar",
    name: "Bienestar",
    description: "Productos de parafarmacia de libre acceso para el bienestar diario.",
    longDescription:
      "SelecciÃ³n de productos de parafarmacia de libre acceso. Esta categorÃ­a se utiliza para demostrar el flujo de compra completo con artÃ­culos no sujetos a prescripciÃ³n.",
    position: 5,
    showInNavigation: false,
    showInCatalog: false,
    image: "/images/products/vitamina-c.svg",
    seoTitle: "Bienestar | Meravia Farma",
    seoDescription: "Productos de parafarmacia de libre acceso para el bienestar diario.",
  },
];

const standardVariants = (sku, label = "Unidades") => [
  { name: `10 ${label}`, sku: `${sku}-10`, price: "44.95", compareAtPrice: "64.00", units: 10, position: 0, stock: 60 },
  { name: `20 ${label}`, sku: `${sku}-20`, price: "59.95", compareAtPrice: "79.95", units: 20, position: 1, stock: 48, isDefault: true },
  { name: `30 ${label}`, sku: `${sku}-30`, price: "89.95", compareAtPrice: "119.95", units: 30, position: 2, stock: 30 },
];

const products = [
  {
    slug: "cenforce-100-mg",
    name: "Cenforce 100 mg",
    category: "viagra-generico",
    sku: "CEN-100",
    shortDescription:
      "Cenforce 100 mg contiene sildenafilo 100 mg por comprimido. Es la concentraciÃ³n de referencia de la gama Cenforce, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Cenforce 100 mg contiene sildenafilo 100 mg por comprimido. Es la concentraciÃ³n de referencia de la gama Cenforce, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Sildenafilo 100 mg",
    concentration: "100 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/cenforce-100-mg.webp",
    featured: true,
    badge: "Oferta",
    variants: standardVariants("CEN-100"),
    attributes: [
      ["Producto", "Cenforce 100 mg"],
      ["Principio activo", "Sildenafilo"],
      ["ConcentraciÃ³n", "100 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 + 10 GRATIS"],
    ],
    related: ["cenforce-150-mg", "cenforce-200-mg", "cenforce-d"],
    seoTitle: "Cenforce 100 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Cenforce 100 mg con sildenafilo 100 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "cenforce-150-mg",
    name: "Cenforce 150 mg",
    category: "viagra-generico",
    sku: "CEN-150",
    shortDescription:
      "Cenforce 150 mg contiene sildenafilo 150 mg por comprimido, fabricado por Centurion Laboratories. ConcentraciÃ³n superior de la gama Cenforce, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Cenforce 150 mg contiene sildenafilo 150 mg por comprimido, fabricado por Centurion Laboratories. ConcentraciÃ³n superior de la gama Cenforce, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Sildenafilo 150 mg",
    concentration: "150 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/cenforce-150-mg.webp",
    badge: "Oferta",
    variants: standardVariants("CEN-150"),
    attributes: [
      ["Producto", "Cenforce 150 mg"],
      ["Principio activo", "Sildenafilo"],
      ["ConcentraciÃ³n", "150 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 + 10 GRATIS"],
    ],
    related: ["cenforce-100-mg", "cenforce-200-mg", "cenforce-d"],
    seoTitle: "Cenforce 150 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Cenforce 150 mg con sildenafilo 150 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "cenforce-200-mg",
    name: "Cenforce 200 mg",
    category: "viagra-generico",
    sku: "CEN-200",
    shortDescription:
      "Cenforce 200 mg contiene sildenafilo 200 mg por comprimido, fabricado por Centurion Laboratories. Es la concentraciÃ³n mÃ¡s alta de sildenafilo disponible en la gama Cenforce.",
    description:
      "Cenforce 200 mg contiene sildenafilo 200 mg por comprimido, fabricado por Centurion Laboratories. Es la concentraciÃ³n mÃ¡s alta de sildenafilo disponible en la gama Cenforce.",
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
      ["ConcentraciÃ³n", "200 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 uds"],
    ],
    related: ["cenforce-100-mg", "cenforce-150-mg", "cenforce-d"],
    seoTitle: "Cenforce 200 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Cenforce 200 mg con sildenafilo 200 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "cenforce-d",
    name: "Cenforce D",
    category: "viagra-generico",
    secondaryCategory: "dapoxetina",
    sku: "CEN-D",
    shortDescription:
      "Cenforce D es una presentaciÃ³n combinada en comprimidos con sildenafilo 100 mg y dapoxetina 60 mg por unidad, fabricado por Centurion Laboratories.",
    description:
      "Cenforce D es una presentaciÃ³n combinada en comprimidos con sildenafilo 100 mg y dapoxetina 60 mg por unidad, fabricado por Centurion Laboratories.",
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
      ["ConcentraciÃ³n", "100 mg + 60 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 uds"],
    ],
    related: ["cenforce-100-mg", "super-kamagra", "cenforce-150-mg"],
    seoTitle: "Cenforce D: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Cenforce D combina sildenafilo 100 mg y dapoxetina 60 mg. Consulta composiciÃ³n, formatos y disponibilidad informativa.",
  },
  {
    slug: "vidalista-20-mg",
    name: "Vidalista 20 mg",
    category: "cialis-generico",
    sku: "VID-20",
    shortDescription:
      "Vidalista 20 mg contiene tadalafilo 20 mg por comprimido. Es la concentraciÃ³n de referencia de la gama Vidalista, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Vidalista 20 mg contiene tadalafilo 20 mg por comprimido. Es la concentraciÃ³n de referencia de la gama Vidalista, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    ingredients: "Tadalafilo 20 mg",
    concentration: "20 mg",
    format: "Comprimidos",
    manufacturer: "Centurion Laboratories",
    image: "/images/products/vidalista-20-mg.webp",
    featured: true,
    badge: "Oferta",
    variants: standardVariants("VID-20"),
    attributes: [
      ["Producto", "Vidalista 20 mg"],
      ["Principio activo", "Tadalafilo"],
      ["ConcentraciÃ³n", "20 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 + 10 GRATIS"],
    ],
    related: ["vidalista-40-mg", "vidalista-60-mg", "vidalista-80-mg"],
    seoTitle: "Vidalista 20 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Vidalista 20 mg con tadalafilo 20 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "vidalista-40-mg",
    name: "Vidalista 40 mg",
    category: "cialis-generico",
    sku: "VID-40",
    shortDescription:
      "Vidalista 40 mg contiene tadalafilo 40 mg por comprimido, fabricado por Centurion Laboratories. ConcentraciÃ³n intermedia de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Vidalista 40 mg contiene tadalafilo 40 mg por comprimido, fabricado por Centurion Laboratories. ConcentraciÃ³n intermedia de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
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
      ["ConcentraciÃ³n", "40 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 uds"],
    ],
    related: ["vidalista-20-mg", "vidalista-60-mg", "vidalista-80-mg"],
    seoTitle: "Vidalista 40 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Vidalista 40 mg con tadalafilo 40 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "vidalista-60-mg",
    name: "Vidalista 60 mg",
    category: "cialis-generico",
    sku: "VID-60",
    shortDescription:
      "Vidalista 60 mg contiene tadalafilo 60 mg por comprimido, fabricado por Centurion Laboratories. ConcentraciÃ³n avanzada de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    description:
      "Vidalista 60 mg contiene tadalafilo 60 mg por comprimido, fabricado por Centurion Laboratories. ConcentraciÃ³n avanzada de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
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
      ["ConcentraciÃ³n", "60 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 uds"],
    ],
    related: ["vidalista-20-mg", "vidalista-40-mg", "vidalista-80-mg"],
    seoTitle: "Vidalista 60 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Vidalista 60 mg con tadalafilo 60 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "vidalista-80-mg",
    name: "Vidalista 80 mg",
    category: "cialis-generico",
    sku: "VID-80",
    shortDescription:
      "Vidalista 80 mg contiene tadalafilo 80 mg por comprimido, fabricado por Centurion Laboratories. Es la concentraciÃ³n mÃ¡s alta disponible en la gama Vidalista.",
    description:
      "Vidalista 80 mg contiene tadalafilo 80 mg por comprimido, fabricado por Centurion Laboratories. Es la concentraciÃ³n mÃ¡s alta disponible en la gama Vidalista.",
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
      ["ConcentraciÃ³n", "80 mg"],
      ["Fabricante", "Centurion Laboratories"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "10 uds Â· 20 uds Â· 30 uds"],
    ],
    related: ["vidalista-20-mg", "vidalista-40-mg", "vidalista-60-mg"],
    seoTitle: "Vidalista 80 mg: informaciÃ³n, composiciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Vidalista 80 mg con tadalafilo 80 mg. Consulta formatos, composiciÃ³n, fabricante y disponibilidad informativa.",
  },
  {
    slug: "kamagra-oral-jelly",
    name: "Kamagra Oral Jelly â€“ 7 sobres",
    category: "kamagra",
    sku: "KAM-OJ",
    shortDescription:
      "Kamagra Oral Jelly es una presentaciÃ³n de sildenafilo 100 mg en formato de gel oral, distribuida en sobres individuales de dosis Ãºnica. A diferencia de los comprimidos de la misma gama, la presentaciÃ³n es en gel, fabricada por Ajanta Pharma.",
    description:
      "Kamagra Oral Jelly es una presentaciÃ³n de sildenafilo 100 mg en formato de gel oral, distribuida en sobres individuales de dosis Ãºnica. A diferencia de los comprimidos de la misma gama, la presentaciÃ³n es en gel, fabricada por Ajanta Pharma.",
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
      ["ConcentraciÃ³n", "100 mg"],
      ["Fabricante", "Ajanta Pharma"],
      ["Formato", "Gel oral"],
      ["Presentaciones", "7 Â· 14 Â· 21 + 7 sobres"],
    ],
    related: ["super-kamagra", "cenforce-100-mg", "cenforce-150-mg"],
    seoTitle: "Kamagra Oral Jelly: informaciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Kamagra Oral Jelly con sildenafilo 100 mg en sobres de gel oral. Consulta composiciÃ³n, formatos y disponibilidad informativa.",
  },
  {
    slug: "super-kamagra",
    name: "Super Kamagra",
    category: "kamagra",
    secondaryCategory: "dapoxetina",
    sku: "SUP-KAM",
    shortDescription:
      "Super Kamagra es una presentaciÃ³n combinada de sildenafilo y dapoxetina en comprimidos, fabricada por Ajanta Pharma.",
    description:
      "Super Kamagra es una presentaciÃ³n combinada de sildenafilo y dapoxetina en comprimidos, fabricada por Ajanta Pharma.",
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
      ["ConcentraciÃ³n", "100 mg + 60 mg"],
      ["Fabricante", "Ajanta Pharma"],
      ["Formato", "Comprimidos"],
      ["Presentaciones", "4 Â· 8 Â· 12 uds"],
    ],
    related: ["kamagra-oral-jelly", "cenforce-d", "cenforce-100-mg"],
    seoTitle: "Super Kamagra: informaciÃ³n y presentaciones | Meravia Farma",
    seoDescription:
      "Super Kamagra combina sildenafilo y dapoxetina. Consulta composiciÃ³n, formatos y disponibilidad informativa.",
  },
  {
    slug: "vitamina-c",
    name: "Vitamina C 1000 mg",
    category: "bienestar",
    sku: "BIEN-VITC",
    shortDescription:
      "Producto de parafarmacia de libre acceso. Complemento alimenticio de vitamina C en comprimidos, con 60 unidades.",
    description:
      "Complemento alimenticio de vitamina C. Producto de demostraciÃ³n para el flujo de compra de artÃ­culos no sujetos a prescripciÃ³n. No es un medicamento.",
    ingredients: "Ácido ascórbico (vitamina C)",
    concentration: "1000 mg",
    format: "60 comprimidos",
    manufacturer: "Meravia Farma Demo",
    image: "/images/products/vitamina-c.svg",
    saleEnabled: true,
    status: "ACTIVE",
    variants: [
      { name: "60 comprimidos", sku: "BIEN-VITC-60", price: "9.95", compareAtPrice: "12.95", units: 60, position: 0, stock: 100, isDefault: true },
      { name: "120 comprimidos", sku: "BIEN-VITC-120", price: "16.95", compareAtPrice: "21.95", units: 120, position: 1, stock: 60 },
    ],
    attributes: [
      ["Producto", "Vitamina C 1000 mg"],
      ["Formato", "60 comprimidos"],
      ["Uso", "Complemento alimenticio"],
      ["Aviso", "No es un medicamento"],
    ],
    related: ["omega-3", "magnesio"],
    seoTitle: "Vitamina C 1000 mg | Meravia Farma",
    seoDescription: "Complemento alimenticio de vitamina C en comprimidos. Producto de parafarmacia de libre acceso.",
  },
  {
    slug: "omega-3",
    name: "Omega 3 1000 mg",
    category: "bienestar",
    sku: "BIEN-OMEGA",
    shortDescription:
      "Producto de parafarmacia de libre acceso. Complemento alimenticio con EPA y DHA en cÃ¡psulas blandas, 60 unidades.",
    description:
      "Complemento alimenticio con EPA y DHA. Producto de demostraciÃ³n para el flujo de compra de artÃ­culos no sujetos a prescripciÃ³n. No es un medicamento.",
    ingredients: "Aceite de pescado (EPA + DHA)",
    concentration: "1000 mg",
    format: "60 cÃ¡psulas",
    manufacturer: "Meravia Farma Demo",
    image: "/images/products/omega-3.svg",
    saleEnabled: true,
    status: "ACTIVE",
    variants: [
      { name: "60 cÃ¡psulas", sku: "BIEN-OMEGA-60", price: "14.95", compareAtPrice: "18.95", units: 60, position: 0, stock: 80, isDefault: true },
      { name: "120 cÃ¡psulas", sku: "BIEN-OMEGA-120", price: "24.95", compareAtPrice: "31.95", units: 120, position: 1, stock: 45 },
    ],
    attributes: [
      ["Producto", "Omega 3 1000 mg"],
      ["Formato", "60 cÃ¡psulas"],
      ["Uso", "Complemento alimenticio"],
      ["Aviso", "No es un medicamento"],
    ],
    related: ["vitamina-c", "magnesio"],
    seoTitle: "Omega 3 1000 mg | Meravia Farma",
    seoDescription: "Complemento alimenticio con EPA y DHA. Producto de parafarmacia de libre acceso.",
  },
  {
    slug: "magnesio",
    name: "Magnesio 375 mg",
    category: "bienestar",
    sku: "BIEN-MAG",
    shortDescription:
      "Producto de parafarmacia de libre acceso. Complemento alimenticio de citrato de magnesio en comprimidos, 90 unidades.",
    description:
      "Complemento alimenticio de citrato de magnesio. Producto de demostraciÃ³n para el flujo de compra de artÃ­culos no sujetos a prescripciÃ³n. No es un medicamento.",
    ingredients: "Citrato de magnesio",
    concentration: "375 mg",
    format: "90 comprimidos",
    manufacturer: "Meravia Farma Demo",
    image: "/images/products/magnesio.svg",
    saleEnabled: true,
    status: "ACTIVE",
    variants: [
      { name: "90 comprimidos", sku: "BIEN-MAG-90", price: "12.95", compareAtPrice: "15.95", units: 90, position: 0, stock: 90, isDefault: true },
      { name: "180 comprimidos", sku: "BIEN-MAG-180", price: "21.95", compareAtPrice: "27.95", units: 180, position: 1, stock: 50 },
    ],
    attributes: [
      ["Producto", "Magnesio 375 mg"],
      ["Formato", "90 comprimidos"],
      ["Uso", "Complemento alimenticio"],
      ["Aviso", "No es un medicamento"],
    ],
    related: ["vitamina-c", "omega-3"],
    seoTitle: "Magnesio 375 mg | Meravia Farma",
    seoDescription: "Complemento alimenticio de citrato de magnesio. Producto de parafarmacia de libre acceso.",
  },
];

const longDescription = (name, ingredient, manufacturer, format) => `
<h2>Â¿QuÃ© es ${name}?</h2>
<p>${name} es una presentaciÃ³n que contiene ${ingredient} y se comercializa en formato de ${format.toLowerCase()}. La informaciÃ³n de esta ficha es de carÃ¡cter informativo y no sustituye la valoraciÃ³n de un profesional sanitario.</p>
<p>El fabricante indicado en el catÃ¡logo es ${manufacturer}. Antes de utilizar cualquier producto, comprueba la composiciÃ³n, las advertencias y las condiciones de dispensaciÃ³n aplicables.</p>
<h2>InformaciÃ³n de seguridad</h2>
<p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un mÃ©dico o farmacÃ©utico si estÃ¡s embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condiciÃ³n de salud.</p>
<h2>Uso responsable</h2>
<p>Los medicamentos sujetos a prescripciÃ³n no deben adquirirse por internet sin la intervenciÃ³n de un profesional sanitario. Meravia Farma mantiene este catÃ¡logo con finalidad informativa y no habilita la venta de productos sujetos a prescripciÃ³n.</p>
`;

const blogCategories = [
  ["salud-sexual-masculina", "Salud sexual masculina", 1],
  ["sildenafilo", "Sildenafilo", 2],
  ["viagra", "Viagra", 3],
  ["tadalafilo", "Tadalafilo", 4],
  ["comparativas", "Comparativas", 5],
  ["kamagra", "Kamagra", 6],
  ["dapoxetina", "Dapoxetina", 7],
  ["guias-de-productos", "GuÃ­as de productos", 8],
  ["tratamientos", "Tratamientos", 9],
  ["bienestar", "Bienestar", 10],
  ["hormonas", "Hormonas", 11],
];

const blogSeed = [
  {
    slug: "disfuncion-erectil",
    title: "DisfunciÃ³n erÃ©ctil: causas, evaluaciÃ³n y opciones de tratamiento",
    cat: "salud-sexual-masculina",
    excerpt:
      "Una guÃ­a informativa sobre las causas de la disfunciÃ³n erÃ©ctil, cÃ³mo se evalÃºa y quÃ© opciones existen para consultar con un profesional sanitario.",
    reading: 22,
    featured: true,
    sections: [
      ["QuÃ© es la disfunciÃ³n erÃ©ctil", "La disfunciÃ³n erÃ©ctil es la dificultad persistente para conseguir o mantener una erecciÃ³n suficiente para una actividad sexual satisfactoria. No se trata de un episodio aislado: para hablar de disfunciÃ³n erÃ©ctil se valora la persistencia y el impacto en la vida sexual."],
      ["Causas frecuentes", "Puede tener causas vasculares, neurolÃ³gicas, hormonales, psicolÃ³gicas o relacionadas con medicamentos y hÃ¡bitos. El estrÃ©s, el tabaquismo, el sedentarismo, el consumo de alcohol y determinadas enfermedades crÃ³nicas son factores que conviene revisar con un profesional."],
      ["CÃ³mo se evalÃºa", "La evaluaciÃ³n suele incluir una historia clÃ­nica, revisiÃ³n de medicamentos y factores de riesgo, exploraciÃ³n cuando procede y, en algunos casos, pruebas complementarias. La valoraciÃ³n individual es imprescindible."],
      ["Opciones de tratamiento", "Las opciones dependen de la causa y del contexto clÃ­nico. Pueden incluir cambios en el estilo de vida, tratamiento psicolÃ³gico, medicamentos sujetos a prescripciÃ³n u otras medidas indicadas por un profesional sanitario."],
      ["CuÃ¡ndo consultar", "Consulta si el problema persiste, aparece de forma repentina, se acompaÃ±a de dolor, cambios en la micciÃ³n o sÃ­ntomas cardiovasculares, o si afecta de forma significativa a tu bienestar."],
    ],
  },
  {
    slug: "que-es-sildenafilo",
    title: "Sildenafilo: quÃ© es, cÃ³mo funciona y quÃ© debes saber",
    cat: "sildenafilo",
    excerpt:
      "GuÃ­a informativa sobre el sildenafilo: mecanismo de acciÃ³n, presentaciones, precauciones y preguntas frecuentes.",
    reading: 13,
    sections: [
      ["QuÃ© es", "El sildenafilo es un principio activo perteneciente al grupo de los inhibidores de la PDE5. Se utiliza en determinados tratamientos para la disfunciÃ³n erÃ©ctil bajo indicaciÃ³n y supervisiÃ³n de un profesional sanitario."],
      ["CÃ³mo funciona", "ActÃºa favoreciendo la relajaciÃ³n del mÃºsculo liso vascular y el flujo sanguÃ­neo en el tejido erÃ©ctil cuando existe estimulaciÃ³n sexual. No provoca una erecciÃ³n de forma automÃ¡tica."],
      ["Precauciones", "No debe combinarse con nitratos ni con determinados medicamentos para la presiÃ³n arterial. Es importante revisar interacciones y contraindicaciones con un mÃ©dico o farmacÃ©utico."],
      ["QuÃ© debes saber", "La dosis, la pauta y la idoneidad dependen de cada persona. No uses este principio activo sin una valoraciÃ³n profesional ni lo compartas con otras personas."],
    ],
  },
  {
    slug: "que-es-viagra",
    title: "Viagra: quÃ© es, para quÃ© sirve y opciones disponibles",
    cat: "viagra",
    excerpt:
      "QuÃ© es Viagra, cuÃ¡l es su principio activo y quÃ© diferencia existe entre la marca y las presentaciones genÃ©ricas.",
    reading: 7,
    sections: [
      ["Viagra y sildenafilo", "Viagra es una marca comercial cuyo principio activo es el sildenafilo. Las presentaciones genÃ©ricas contienen el mismo principio activo, aunque pueden variar el fabricante, el envase y la informaciÃ³n disponible."],
      ["Para quÃ© se utiliza", "Se utiliza en el tratamiento de la disfunciÃ³n erÃ©ctil bajo indicaciÃ³n mÃ©dica. No es un producto de uso recreativo ni debe utilizarse sin valoraciÃ³n profesional."],
      ["QuÃ© comparar", "Antes de valorar una opciÃ³n, revisa composiciÃ³n, concentraciÃ³n, fabricante, formato y condiciones de dispensaciÃ³n. La informaciÃ³n del catÃ¡logo no sustituye una consulta sanitaria."],
    ],
  },
  {
    slug: "tadalafilo",
    title: "Tadalafilo: quÃ© es, cÃ³mo funciona y quÃ© debes saber",
    cat: "tadalafilo",
    excerpt:
      "InformaciÃ³n sobre el tadalafilo, su mecanismo de acciÃ³n, duraciÃ³n orientativa y precauciones principales.",
    reading: 12,
    sections: [
      ["QuÃ© es", "El tadalafilo es un inhibidor de la PDE5 utilizado en determinados tratamientos de disfunciÃ³n erÃ©ctil. Su uso requiere valoraciÃ³n mÃ©dica."],
      ["CÃ³mo funciona", "Favorece el flujo sanguÃ­neo en el tejido erÃ©ctil en presencia de estimulaciÃ³n sexual. La respuesta varÃ­a entre personas."],
      ["Precauciones", "No debe combinarse con nitratos. Revisa con un profesional las interacciones, contraindicaciones y efectos adversos."],
    ],
  },
  {
    slug: "sildenafilo-vs-tadalafilo",
    title: "Sildenafilo vs tadalafilo: diferencias y similitudes",
    cat: "comparativas",
    excerpt:
      "Comparativa informativa entre sildenafilo y tadalafilo: mecanismo, duraciÃ³n orientativa y factores a valorar.",
    reading: 11,
    sections: [
      ["Similitudes", "Ambos son inhibidores de la PDE5 y actÃºan sobre la respuesta vascular durante la estimulaciÃ³n sexual. Ninguno sustituye la valoraciÃ³n clÃ­nica."],
      ["Diferencias orientativas", "Pueden diferir en el inicio de acciÃ³n, la duraciÃ³n orientativa y las presentaciones disponibles. Estas diferencias no implican que uno sea mejor que otro de forma universal."],
      ["QuÃ© valorar", "La elecciÃ³n corresponde a un profesional sanitario, que valora el perfil clÃ­nico, los medicamentos concurrentes y las preferencias de la persona."],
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
      ["Marcas y principios activos", "Cialis contiene tadalafilo y Viagra contiene sildenafilo. Son principios activos diferentes, aunque pertenecen a la misma familia farmacolÃ³gica."],
      ["DuraciÃ³n e inicio", "La duraciÃ³n y el tiempo hasta el inicio del efecto pueden variar. La respuesta individual depende de mÃºltiples factores."],
      ["DecisiÃ³n clÃ­nica", "No elijas un tratamiento por comparaciones aisladas. Consulta con un profesional sanitario para valorar la opciÃ³n adecuada."],
    ],
  },
  {
    slug: "kamagra-guia",
    title: "Kamagra: quÃ© es y quÃ© conviene comprobar antes de confiar en un producto",
    cat: "kamagra",
    excerpt:
      "GuÃ­a para entender quÃ© es Kamagra, quÃ© presentaciones existen y quÃ© comprobaciones de seguridad conviene hacer.",
    reading: 18,
    sections: [
      ["QuÃ© es Kamagra", "Kamagra es una denominaciÃ³n comercial asociada a presentaciones con sildenafilo. La informaciÃ³n disponible varÃ­a segÃºn el fabricante y el canal."],
      ["Comprobaciones", "Antes de considerar cualquier producto, comprueba el principio activo, la concentraciÃ³n, el fabricante, el lote y la informaciÃ³n de seguridad. DesconfÃ­a de envases sin trazabilidad."],
      ["DispensaciÃ³n", "Los medicamentos sujetos a prescripciÃ³n deben dispensarse conforme a la normativa aplicable. La compra por internet de estos productos puede ser ilegal y entraÃ±ar riesgos."],
    ],
  },
  {
    slug: "que-es-dapoxetina",
    title: "Dapoxetina: quÃ© es y su relaciÃ³n con la eyaculaciÃ³n precoz",
    cat: "dapoxetina",
    excerpt:
      "InformaciÃ³n sobre la dapoxetina, su uso en eyaculaciÃ³n precoz y las precauciones que deben valorarse.",
    reading: 20,
    sections: [
      ["QuÃ© es", "La dapoxetina es un principio activo utilizado en determinados tratamientos de eyaculaciÃ³n precoz bajo indicaciÃ³n mÃ©dica."],
      ["CÃ³mo se valora", "La eyaculaciÃ³n precoz tiene un componente multifactorial. La evaluaciÃ³n profesional permite descartar causas mÃ©dicas y valorar opciones adecuadas."],
      ["Precauciones", "No debe combinarse con determinados medicamentos. Es imprescindible revisar interacciones y contraindicaciones con un profesional sanitario."],
    ],
  },
  {
    slug: "salud-sexual-masculina",
    title: "Salud sexual masculina: hÃ¡bitos, prevenciÃ³n y cuÃ¡ndo consultar",
    cat: "salud-sexual-masculina",
    excerpt:
      "HÃ¡bitos saludables, factores de riesgo y seÃ±ales que aconsejan consultar con un profesional.",
    reading: 15,
    sections: [
      ["Salud cardiovascular y sexual", "La salud sexual estÃ¡ relacionada con la salud cardiovascular, el descanso, el estrÃ©s y los hÃ¡bitos. Cuidar estos factores contribuye al bienestar general."],
      ["HÃ¡bitos", "La actividad fÃ­sica regular, una alimentaciÃ³n equilibrada, no fumar y moderar el alcohol son medidas Ãºtiles. No sustituyen la valoraciÃ³n de un profesional cuando existe un problema persistente."],
      ["CuÃ¡ndo consultar", "Consulta si los sÃ­ntomas persisten, aparecen cambios repentinos o afectan a tu calidad de vida. La informaciÃ³n online no sustituye una consulta."],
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
      ["Misma familia, distinta concentraciÃ³n", "Cenforce 100, 150 y 200 mg comparten principio activo y fabricante. La diferencia principal es la concentraciÃ³n por comprimido."],
      ["QuÃ© no debe asumirse", "Una concentraciÃ³n mayor no equivale automÃ¡ticamente a mayor eficacia. La idoneidad depende de la valoraciÃ³n clÃ­nica."],
      ["CÃ³mo comparar", "Revisa composiciÃ³n, presentaciÃ³n, formato y condiciones de dispensaciÃ³n. Consulta siempre con un profesional sanitario."],
    ],
  },
  {
    slug: "vidalista-20-40-60-80",
    title: "Vidalista 20, 40, 60 y 80 mg: cÃ³mo comparar las presentaciones",
    cat: "guias-de-productos",
    excerpt:
      "GuÃ­a comparativa de las presentaciones Vidalista y de la informaciÃ³n que conviene revisar.",
    reading: 14,
    sections: [
      ["Presentaciones", "Vidalista 20, 40, 60 y 80 mg contienen tadalafilo en distintas concentraciones. Cada presentaciÃ³n debe valorarse de forma individual."],
      ["Factores a revisar", "ComposiciÃ³n, fabricante, formato, condiciones de dispensaciÃ³n y estado de salud son factores relevantes."],
      ["Uso responsable", "No utilices medicamentos sujetos a prescripciÃ³n sin supervisiÃ³n profesional."],
    ],
  },
  {
    slug: "pastillas-para-la-ereccion",
    title: "Pastillas para la erecciÃ³n: quÃ© opciones existen y quÃ© valorar",
    cat: "tratamientos",
    excerpt:
      "Panorama informativo de las opciones disponibles y de los factores que un profesional valora.",
    reading: 12,
    sections: [
      ["Opciones", "Existen distintas opciones terapÃ©uticas para la disfunciÃ³n erÃ©ctil. Su indicaciÃ³n depende de la causa y del perfil clÃ­nico."],
      ["QuÃ© valorar", "Interacciones, contraindicaciones, efectos adversos y expectativas realistas son aspectos que deben revisarse con un profesional."],
      ["No todo es un medicamento", "Los hÃ¡bitos, la salud cardiovascular y el bienestar psicolÃ³gico tambiÃ©n influyen. La informaciÃ³n de esta guÃ­a es orientativa."],
    ],
  },
  {
    slug: "eyaculacion-precoz",
    title: "EyaculaciÃ³n precoz: quÃ© es, causas y cuÃ¡ndo consultar",
    cat: "salud-sexual-masculina",
    excerpt:
      "QuÃ© se entiende por eyaculaciÃ³n precoz, quÃ© factores pueden influir y cuÃ¡ndo buscar ayuda profesional.",
    reading: 15,
    sections: [
      ["QuÃ© es", "La eyaculaciÃ³n precoz se define por una eyaculaciÃ³n que ocurre antes de lo deseado y genera malestar. La experiencia es individual."],
      ["Causas", "Pueden influir factores psicolÃ³gicos, hormonales, neurolÃ³gicos o relacionados con la salud general. La evaluaciÃ³n profesional ayuda a orientar el abordaje."],
      ["CuÃ¡ndo consultar", "Consulta si el problema es persistente o afecta a tu bienestar o al de tu pareja. Existen opciones de evaluaciÃ³n y tratamiento."],
    ],
  },
  {
    slug: "no-puedo-mantener-la-ereccion",
    title: "No puedo mantener la erecciÃ³n: posibles causas y siguientes pasos",
    cat: "salud-sexual-masculina",
    excerpt:
      "Posibles causas de la dificultad para mantener la erecciÃ³n y pasos Ãºtiles para abordarlo.",
    reading: 13,
    sections: [
      ["No es un diagnÃ³stico", "Un episodio aislado no define un problema de salud. La persistencia y el contexto son importantes."],
      ["Posibles factores", "EstrÃ©s, cansancio, medicamentos, factores vasculares y otros elementos pueden influir. La valoraciÃ³n profesional permite orientar el estudio."],
      ["Siguientes pasos", "Revisa tus hÃ¡bitos, evita la automedicaciÃ³n y consulta si el problema persiste o se acompaÃ±a de otros sÃ­ntomas."],
    ],
  },
  {
    slug: "como-mejorar-la-ereccion",
    title: "CÃ³mo mejorar la erecciÃ³n: hÃ¡bitos y factores que influyen",
    cat: "bienestar",
    excerpt:
      "HÃ¡bitos de estilo de vida que pueden contribuir a la salud sexual masculina y cuÃ¡ndo consultar.",
    reading: 11,
    sections: [
      ["HÃ¡bitos", "La actividad fÃ­sica, el descanso, una alimentaciÃ³n equilibrada y la reducciÃ³n del estrÃ©s forman parte de un enfoque saludable."],
      ["Salud cardiovascular", "El flujo sanguÃ­neo es clave en la respuesta erÃ©ctil. Controlar factores de riesgo cardiovascular es importante."],
      ["Expectativas", "Los cambios requieren tiempo y no sustituyen la atenciÃ³n profesional cuando existe un problema persistente."],
    ],
  },
  {
    slug: "problemas-de-ereccion-a-los-50",
    title: "Problemas de erecciÃ³n a los 50: quÃ© cambia y cuÃ¡ndo consultar",
    cat: "salud-sexual-masculina",
    excerpt:
      "Cambios asociados a la edad, factores de riesgo y recomendaciones para consultar.",
    reading: 12,
    sections: [
      ["Cambios con la edad", "Con la edad pueden cambiar la respuesta sexual, el tiempo de recuperaciÃ³n y otros factores. No todas las dificultades son inevitables ni deben normalizarse sin valoraciÃ³n."],
      ["Factores de riesgo", "La salud cardiovascular, los medicamentos y los hÃ¡bitos influyen. Una revisiÃ³n profesional puede ayudar a identificar causas tratables."],
      ["CuÃ¡ndo consultar", "Consulta si el problema persiste o afecta a tu bienestar. La atenciÃ³n temprana permite valorar opciones."],
    ],
  },
  {
    slug: "testosterona-baja-en-hombres",
    title: "Testosterona baja en hombres: seÃ±ales, diagnÃ³stico y tratamiento",
    cat: "hormonas",
    excerpt:
      "QuÃ© es la testosterona baja, cÃ³mo se diagnostica y por quÃ© no debe autotratarse.",
    reading: 16,
    sections: [
      ["QuÃ© es", "La testosterona es una hormona con funciones relevantes en el organismo. La deficiencia debe diagnosticarse con una valoraciÃ³n clÃ­nica y analÃ­tica adecuada."],
      ["DiagnÃ³stico", "Los sÃ­ntomas por sÃ­ solos no confirman una deficiencia. Se requieren pruebas y contexto clÃ­nico."],
      ["Tratamiento", "El tratamiento, cuando estÃ¡ indicado, debe supervisarse por un profesional. La automedicaciÃ³n puede ser peligrosa."],
    ],
  },
  {
    slug: "mejor-viagra-generico",
    title: "Â¿CuÃ¡l es el mejor Viagra genÃ©rico? QuÃ© comparar antes de elegir",
    cat: "guias-de-productos",
    excerpt:
      "CÃ³mo comparar presentaciones genÃ©ricas con sildenafilo sin caer en afirmaciones simplistas.",
    reading: 10,
    sections: [
      ["No existe una respuesta universal", "La mejor opciÃ³n depende de la valoraciÃ³n clÃ­nica y de las circunstancias de cada persona. Las comparaciones de precio o concentraciÃ³n no bastan."],
      ["QuÃ© comparar", "ComposiciÃ³n, fabricante, presentaciÃ³n, condiciones de dispensaciÃ³n y seguridad son aspectos relevantes."],
      ["Uso responsable", "No compres medicamentos sujetos a prescripciÃ³n sin la intervenciÃ³n de un profesional sanitario."],
    ],
  },
  {
    slug: "sildenafilo-efectos-secundarios",
    title: "Efectos secundarios del sildenafilo: cuÃ¡les son y cuÃ¡ndo consultar",
    cat: "sildenafilo",
    excerpt:
      "Efectos adversos frecuentes, seÃ±ales de alerta y precauciones importantes del sildenafilo.",
    reading: 11,
    sections: [
      ["Efectos frecuentes", "Pueden aparecer cefalea, rubefacciÃ³n, congestiÃ³n nasal o molestias digestivas. La intensidad varÃ­a entre personas."],
      ["SeÃ±ales de alerta", "Busca atenciÃ³n mÃ©dica urgente si aparece dolor torÃ¡cico, dificultad respiratoria, pÃ©rdida de visiÃ³n o una erecciÃ³n prolongada y dolorosa."],
      ["Interacciones", "No combinar con nitratos. Revisa todos los medicamentos con un profesional sanitario."],
    ],
  },
];

const faqs = [
  ["Â¿QuÃ© es una parafarmacia?", "Una parafarmacia es un establecimiento que comercializa productos de libre acceso que no requieren prescripciÃ³n mÃ©dica. A diferencia de una farmacia, no dispensa medicamentos sujetos a prescripciÃ³n.", "general"],
  ["Â¿CÃ³mo funciona el pago contra reembolso?", "Con el pago contra reembolso, abonas el importe del pedido al transportista en el momento de la entrega, en efectivo o con tarjeta segÃºn el repartidor. No se realiza ningÃºn cargo por adelantado.", "pagos"],
  ["Â¿CuÃ¡nto tarda la entrega?", "El plazo orientativo es de 24 a 48 horas laborables desde la confirmaciÃ³n del pedido en la PenÃ­nsula. Las islas y Ceuta y Melilla pueden tener plazos diferentes. Consulta la configuraciÃ³n de envÃ­os vigente.", "envios"],
  ["Â¿Puedo devolver un producto?", "SÃ­. Dispone de 14 dÃ­as naturales desde la recepciÃ³n para ejercer el derecho de desistimiento, conforme al artÃ­culo 102 del Real Decreto Legislativo 1/2007 (TRLGDCU). El producto debe estar en su estado original y sin abrir.", "devoluciones"],
  ["Â¿Los productos son originales y seguros?", "El catÃ¡logo identifica fabricante, composiciÃ³n y formato. No se comercializan medicamentos sujetos a prescripciÃ³n. La informaciÃ³n publicada tiene carÃ¡cter informativo y no sustituye la valoraciÃ³n de un profesional sanitario.", "productos"],
  ["Â¿Necesito cuenta para hacer un pedido?", "No. Los pedidos se realizan como invitado: solo necesitas nombre, telÃ©fono, correo electrÃ³nico y direcciÃ³n de entrega.", "pedidos"],
  ["Â¿CuÃ¡les son los gastos de envÃ­o?", "Los gastos de envÃ­o se calculan segÃºn el destino y el mÃ©todo seleccionado. La configuraciÃ³n puede incluir envÃ­o gratuito a partir de un importe determinado. El importe se muestra antes de confirmar.", "envios"],
  ["Â¿QuÃ© diferencia hay entre parafarmacia y farmacia?", "La farmacia dispensa medicamentos, incluidos los sujetos a prescripciÃ³n, bajo la supervisiÃ³n de un farmacÃ©utico titulado. La parafarmacia comercializa productos de libre acceso.", "general"],
  ["Â¿CÃ³mo estÃ¡n protegidos mis datos personales?", "Los datos se tratan conforme al RGPD y la LOPDGDD. Puedes ejercer tus derechos de acceso, rectificaciÃ³n, supresiÃ³n, oposiciÃ³n, limitaciÃ³n y portabilidad escribiendo a hola@meraviafarma.com.", "privacidad"],
  ["Â¿Necesito crear una cuenta para comprar?", "No. Puedes completar el pedido como invitado. Solo necesitas introducir tu direcciÃ³n de entrega y un telÃ©fono de contacto para coordinar la entrega.", "pedidos"],
  ["Â¿CuÃ¡nto tarda el envÃ­o?", "El plazo orientativo es de 24 horas laborables en la PenÃ­nsula, con posibles variaciones en islas y Ceuta y Melilla. Consulta la configuraciÃ³n de envÃ­os vigente.", "envios"],
  ["Â¿Es seguro comprar en Meravia Farma?", "La tienda utiliza conexiÃ³n cifrada y aplica medidas de seguridad para proteger los datos. No se almacenan datos de tarjeta porque el mÃ©todo inicial es el pago contra reembolso.", "seguridad"],
  ["Â¿QuÃ© tipo de productos venden?", "El catÃ¡logo incluye productos de parafarmacia de libre acceso. Los productos sujetos a prescripciÃ³n se muestran Ãºnicamente con finalidad informativa y no se habilitan para la venta online.", "productos"],
  ["Â¿Tienes una pregunta que no aparece aquÃ­?", "EscrÃ­benos a hola@meraviafarma.com y te respondemos en un plazo de 24-48 h laborables. Incluye tu nÃºmero de pedido si la consulta estÃ¡ relacionada con un pedido en curso.", "general"],
];

const emailTemplates = [
  {
    key: "order-confirmation",
    name: "ConfirmaciÃ³n de pedido",
    subject: "Pedido {{orderNumber}} confirmado Â· Meravia Farma",
    html: "<h1>Gracias por tu pedido, {{firstName}}</h1><p>Hemos recibido tu pedido <strong>{{orderNumber}}</strong> por un importe de {{total}}.</p><p>Te avisaremos cuando salga de nuestro almacÃ©n.</p>",
  },
  {
    key: "order-status-update",
    name: "ActualizaciÃ³n de estado",
    subject: "Tu pedido {{orderNumber}} estÃ¡ {{status}} Â· Meravia Farma",
    html: "<h1>Tu pedido avanza</h1><p>El pedido <strong>{{orderNumber}}</strong> ha pasado al estado <strong>{{status}}</strong>.</p>",
  },
  {
    key: "contact-message",
    name: "ConfirmaciÃ³n de contacto",
    subject: "Hemos recibido tu mensaje Â· Meravia Farma",
    html: "<h1>Gracias por escribirnos, {{name}}</h1><p>Responderemos a tu consulta en un plazo de 24-48 h laborables.</p>",
  },
  {
    key: "newsletter-welcome",
    name: "Bienvenida a la newsletter",
    subject: "Bienvenido/a a Meravia Farma",
    html: "<h1>Gracias por suscribirte</h1><p>RecibirÃ¡s novedades y guÃ­as de bienestar. Puedes darte de baja cuando quieras.</p>",
  },
  {
    key: "admin-new-order",
    name: "Nuevo pedido (equipo)",
    subject: "Nuevo pedido {{orderNumber}} Â· {{total}}",
    html: "<h1>Nuevo pedido</h1><p>Se ha creado el pedido <strong>{{orderNumber}}</strong> por {{total}}.</p>",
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
  ["categories.write", "Gestionar categorÃ­as"],
  ["blog.write", "Gestionar blog"],
  ["media.write", "Gestionar medios"],
  ["settings.write", "Gestionar ajustes"],
  ["payments.write", "Gestionar pagos"],
  ["shipping.write", "Gestionar envÃ­os"],
  ["users.write", "Gestionar usuarios y roles"],
  ["audit.read", "Ver auditorÃ­a"],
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
  console.log("Seeding Meravia Farmaâ€¦");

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
    const content = `
      <p class="lead">${post.excerpt}</p>
      ${post.sections.map(([heading, body]) => `<h2>${heading}</h2><p>${body}</p>`).join("")}
      <div class="notice"><strong>Aviso importante:</strong> esta informaciÃ³n tiene carÃ¡cter divulgativo y no sustituye el diagnÃ³stico, consejo o tratamiento de un profesional sanitario. No inicies, cambies ni suspendas un tratamiento sin supervisiÃ³n.</div>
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
        seoTitle: `${post.title} | Meravia Farma`,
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
        seoTitle: `${post.title} | Meravia Farma`,
        seoDescription: post.excerpt,
        canonicalUrl: `/consejos/${post.slug}`,
      },
    });
  }

  const settings = {
    "site.name": ["Meravia Farma", "general", "Nombre del sitio", "text"],
    "site.tagline": ["Tu parafarmacia. Productos e informaciÃ³n en un solo lugar.", "general", "Tagline", "text"],
    "site.description": [
      "CatÃ¡logo informativo de parafarmacia y salud sexual masculina. Consulta composiciÃ³n, presentaciones, fabricante y disponibilidad.",
      "general",
      "DescripciÃ³n",
      "textarea",
    ],
    "site.email": ["hola@meraviafarma.com", "contact", "Email de contacto", "text"],
    "site.phone": ["", "contact", "TelÃ©fono", "text"],
    "site.address": ["EspaÃ±a", "contact", "DirecciÃ³n", "text"],
    "site.announcement": [
      "Pago contra reembolso Â· Entrega en 24 h Â· Sin tarjeta bancaria",
      "general",
      "Barra de anuncios",
      "text",
    ],
    "site.announcementEnabled": [true, "general", "Mostrar barra de anuncios", "boolean"],
    "site.heroKicker": ["CatÃ¡logo actualizado", "homepage", "Kicker del hero", "text"],
    "site.heroTitle": ["Tu parafarmacia.", "homepage", "TÃ­tulo del hero", "text"],
    "site.heroAccent": ["Productos e informaciÃ³n en un solo lugar.", "homepage", "TÃ­tulo destacado", "text"],
    "site.heroText": [
      "Cenforce, Vidalista, Kamagra y Dapoxetina: consulta principio activo, concentraciÃ³n, fabricante y precio. Pago contra reembolso, envÃ­o en 24 h.",
      "homepage",
      "Texto del hero",
      "textarea",
    ],
    "site.shippingMessage": ["EnvÃ­o gratuito en la PenÃ­nsula", "shipping", "Mensaje de envÃ­o", "text"],
    "site.legalName": ["Meravia Farma â€” Proyecto de demostraciÃ³n", "legal", "Nombre legal", "text"],
    "site.legalNif": ["No disponible (demo)", "legal", "NIF/CIF", "text"],
    "site.social.instagram": ["#", "social", "Instagram", "url"],
    "site.social.facebook": ["#", "social", "Facebook", "url"],
    "site.social.x": ["#", "social", "X / Twitter", "url"],
    "site.newsletterTitle": ["SÃ© el primero en conocer nuestras ofertas y novedades.", "homepage", "TÃ­tulo newsletter", "text"],
    "site.newsletterText": [
      "SuscrÃ­bete para recibir alertas de precio y consejos de bienestar. Sin spam, puedes darte de baja cuando quieras.",
      "homepage",
      "Texto newsletter",
      "textarea",
    ],
    "seo.title": ["Meravia Farma | CatÃ¡logo de productos", "seo", "Meta tÃ­tulo", "text"],
    "seo.description": [
      "Parafarmacia online en EspaÃ±a. Consulta informaciÃ³n sobre Viagra GenÃ©rico, Cialis GenÃ©rico, Kamagra y Dapoxetina: composiciÃ³n, concentraciones, presentaciones y disponibilidad.",
      "seo",
      "Meta descripciÃ³n",
      "textarea",
    ],
    "seo.robots": ["index, follow", "seo", "Robots", "text"],
    "seo.canonical": ["http://localhost:3000", "seo", "URL canÃ³nica", "url"],
    "email.provider": ["outbox", "email", "Proveedor de email", "select"],
    "email.from": ["Meravia Farma <no-reply@example.com>", "email", "Remitente", "text"],
    "shipping.freeThreshold": ["0", "shipping", "Umbral de envÃ­o gratuito", "number"],
    "shipping.estimatedDelivery": ["24-48 h laborables", "shipping", "Plazo estimado", "text"],
    "shipping.returnsDays": ["14", "shipping", "DÃ­as de devoluciÃ³n", "number"],
    "commerce.enabled": [true, "commerce", "Activar compra de productos permitidos", "boolean"],
    "commerce.allowRegulatedSale": [process.env.ENABLE_ALL_PRODUCT_SALES === "true", "commerce", "Permitir venta regulada autorizada", "boolean"],
    "commerce.regulatedMessage": [
      "Producto sujeto a prescripciÃ³n. La ficha se ofrece Ãºnicamente con finalidad informativa; no se habilita la venta online.",
      "commerce",
      "Mensaje para productos regulados",
      "textarea",
    ],
    "homepage.featuredTitle": ["Productos destacados de nuestro catÃ¡logo.", "homepage", "TÃ­tulo destacados", "text"],
    "homepage.featuredText": [
      "Consulta las referencias principales de Cenforce, Vidalista y Kamagra con su composiciÃ³n, presentaciÃ³n y disponibilidad.",
      "homepage",
      "Texto destacados",
      "textarea",
    ],
    "footer.legal": [
      "La informaciÃ³n publicada en este sitio tiene carÃ¡cter informativo y no sustituye el consejo de un mÃ©dico, farmacÃ©utico u otro profesional sanitario. La disponibilidad, dispensaciÃ³n y utilizaciÃ³n de cada producto estÃ¡n sujetas a la normativa aplicable.",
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
      instructions: "No se realiza ningÃºn cargo por adelantado. Prepara el importe exacto o consulta al repartidor si acepta tarjeta.",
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
      instructions: "No se realiza ningÃºn cargo por adelantado. Prepara el importe exacto o consulta al repartidor si acepta tarjeta.",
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
    update: { name: "PenÃ­nsula", countries: ["ES"], regions: ["PenÃ­nsula"], isActive: true },
    create: { id: "zone-peninsula", name: "PenÃ­nsula", countries: ["ES"], regions: ["PenÃ­nsula"], isActive: true },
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
    { zoneId: peninsula.id, code: "standard-peninsula", name: "EnvÃ­o estÃ¡ndar", description: "Entrega en 24-48 h laborables en la PenÃ­nsula.", price: "0.00", freeThreshold: "0.00", estimatedDelivery: "24-48 h laborables", position: 0 },
    { zoneId: baleares.id, code: "standard-baleares", name: "EnvÃ­o a Baleares", description: "Entrega en 48-72 h laborables.", price: "5.95", freeThreshold: "60.00", estimatedDelivery: "48-72 h laborables", position: 0 },
    { zoneId: canarias.id, code: "standard-canarias", name: "EnvÃ­o a Canarias, Ceuta y Melilla", description: "Entrega en 3-5 dÃ­as laborables.", price: "12.95", freeThreshold: "90.00", estimatedDelivery: "3-5 dÃ­as laborables", position: 0 },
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
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@meravia.local";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin123!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "Administrador Meravia", passwordHash },
    create: { email: adminEmail, name: "Administrador Meravia", passwordHash },
  });
  await prisma.adminUser.upsert({
    where: { userId: adminUser.id },
    update: { roleId: superRole.id, status: "ACTIVE" },
    create: { userId: adminUser.id, roleId: superRole.id, status: "ACTIVE" },
  });

  // Demo customers and orders (non-regulated products only)
  const demoCustomers = [
    ["lucia@example.com", "LucÃ­a", "GarcÃ­a", "+34 600 111 222", "Madrid"],
    ["javier@example.com", "Javier", "MartÃ­n", "+34 600 333 444", "Valencia"],
    ["ana@example.com", "Ana", "LÃ³pez", "+34 600 555 666", "Sevilla"],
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
  const demoOrders = [
    { number: "MFA-2026-0001", status: "NEW", paymentStatus: "PENDING", shippingStatus: "PENDING", customer: 0, items: [[vitam, 0, 1]], total: "9.95" },
    { number: "MFA-2026-0002", status: "SHIPPED", paymentStatus: "PENDING", shippingStatus: "SHIPPED", customer: 1, items: [[omega, 0, 2]], total: "29.90" },
    { number: "MFA-2026-0003", status: "DELIVERED", paymentStatus: "PAID", shippingStatus: "DELIVERED", customer: 2, items: [[mag, 0, 1], [vitam, 0, 1]], total: "22.90" },
    { number: "MFA-2026-0004", status: "PROCESSING", paymentStatus: "PENDING", shippingStatus: "PREPARING", customer: 0, items: [[omega, 1, 1]], total: "24.95" },
  ];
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
            { status: "NEW", note: "Pedido de demostraciÃ³n creado por el seed." },
            ...(order.status !== "NEW" ? [{ status: order.status, note: "Estado de demostraciÃ³n." }] : []),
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

