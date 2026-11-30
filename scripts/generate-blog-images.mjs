import { mkdir, writeFile } from "node:fs/promises";

const posts = [
  ["cenforce-100-150-200", "Cenforce: cómo comparar presentaciones", "Guías de productos", "#0b4f6c", "#18a879"],
  ["cialis-vs-viagra", "Cialis y Viagra: diferencias", "Comparativas", "#244a7c", "#19a974"],
  ["como-mejorar-la-ereccion", "Cómo mejorar la erección", "Bienestar", "#166b63", "#1bb58a"],
  ["disfuncion-erectil", "Disfunción eréctil", "Salud sexual masculina", "#123b5d", "#16a77e"],
  ["eyaculacion-precoz", "Eyaculación precoz", "Salud sexual masculina", "#62406f", "#d77b9c"],
  ["kamagra-guia", "Guía sobre Kamagra", "Kamagra", "#164f65", "#2bb39b"],
  ["mejor-viagra-generico", "Cómo comparar Viagra genérico", "Guías de productos", "#28527a", "#e7a83b"],
  ["no-puedo-mantener-la-ereccion", "No puedo mantener la erección", "Salud sexual masculina", "#174d5b", "#20b486"],
  ["pastillas-para-la-ereccion", "Pastillas para la erección", "Tratamientos", "#3d4d7a", "#54c0a2"],
  ["problemas-de-ereccion-a-los-50", "Problemas de erección a los 50", "Salud sexual masculina", "#514d2c", "#d4a637"],
  ["que-es-dapoxetina", "Qué es la dapoxetina", "Dapoxetina", "#553e6b", "#cf7db1"],
  ["que-es-sildenafilo", "Qué es el sildenafilo", "Sildenafilo", "#124f70", "#20b889"],
  ["que-es-viagra", "Qué es Viagra", "Guías de productos", "#244a7c", "#e2a633"],
  ["salud-sexual-masculina", "Salud sexual masculina", "Salud sexual masculina", "#0c5b58", "#19b88e"],
  ["sildenafilo-efectos-secundarios", "Efectos secundarios del sildenafilo", "Sildenafilo", "#4b426c", "#d17cae"],
  ["sildenafilo-vs-tadalafilo", "Sildenafilo frente a tadalafilo", "Comparativas", "#214e76", "#39b69b"],
  ["tadalafilo", "Qué es el tadalafilo", "Tadalafilo", "#155b69", "#22b58b"],
  ["testosterona-baja-en-hombres", "Testosterona baja en hombres", "Hormonas", "#625126", "#d5a83b"],
  ["vidalista-20-40-60-80", "Cómo comparar Vidalista", "Guías de productos", "#24486f", "#26b391"],
];

const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const wrap = (value, max = 30) => {
  const words = value.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
};

await mkdir("public/images/blog/v2", { recursive: true });
for (const [slug, title, category, dark, accent] of posts) {
  const lines = wrap(title);
  const titleMarkup = lines
    .map((line, index) => `<text x="84" y="${410 + index * 48}" font-family="Arial, sans-serif" font-size="38" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(title)}</title>
  <desc id="desc">Ilustración editorial de Saludonnet sobre ${escapeXml(category)}.</desc>
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
    <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#ffffff" stroke-opacity=".08"/></pattern>
  </defs>
  <rect width="1200" height="675" rx="32" fill="url(#bg)"/>
  <rect width="1200" height="675" rx="32" fill="url(#grid)"/>
  <circle cx="1020" cy="120" r="180" fill="#ffffff" opacity=".08"/>
  <circle cx="145" cy="600" r="210" fill="#ffffff" opacity=".06"/>
  <rect x="84" y="74" width="350" height="42" rx="21" fill="#ffffff" opacity=".16"/>
  <text x="108" y="102" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="#ffffff">${escapeXml(category.toUpperCase())}</text>
  <g transform="translate(850 178)">
    <rect x="0" y="36" width="190" height="145" rx="24" fill="#ffffff" opacity=".94"/>
    <rect x="22" y="58" width="112" height="12" rx="6" fill="${accent}"/>
    <rect x="22" y="86" width="145" height="9" rx="4" fill="${dark}" opacity=".18"/>
    <rect x="22" y="108" width="120" height="9" rx="4" fill="${dark}" opacity=".18"/>
    <path d="M24 150h28l18-30 18 42 22-58 18 34h38" fill="none" stroke="${accent}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="166" cy="25" r="28" fill="${accent}"/>
    <path d="M151 25h30M166 10v30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  </g>
  <text x="84" y="344" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="#b9f4dc">GUÍA DE SALUD · SALUDONNET</text>
  ${titleMarkup}
  <text x="84" y="608" font-family="Arial, sans-serif" font-size="18" fill="#ffffff" opacity=".8">Información divulgativa y responsable</text>
</svg>`;
  await writeFile(`public/images/blog/v2/${slug}.svg`, svg, "utf8");
}

console.log(`Generated ${posts.length} topic-specific blog images.`);
