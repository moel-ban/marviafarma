import fs from 'node:fs/promises';
import path from 'node:path';
await fs.mkdir('public/images/products',{recursive:true});
await fs.mkdir('public/images/blog',{recursive:true});
const products=[
 {file:'cenforce-100-mg',name:'CENFORCE',dose:'100 mg',sub:'SILDENAFILO',color:'#1f6fb2',pills:10,note:'10 comprimidos'},
 {file:'cenforce-150-mg',name:'CENFORCE',dose:'150 mg',sub:'SILDENAFILO',color:'#1f6fb2',pills:10,note:'10 comprimidos'},
 {file:'cenforce-200-mg',name:'CENFORCE',dose:'200 mg',sub:'SILDENAFILO',color:'#1f6fb2',pills:10,note:'10 comprimidos'},
 {file:'cenforce-d',name:'CENFORCE D',dose:'100 + 60',sub:'SILDENAFILO + DAPOXETINA',color:'#1f6fb2',pills:10,note:'10 comprimidos'},
 {file:'vidalista-20-mg',name:'VIDALISTA',dose:'20 mg',sub:'TADALAFILO',color:'#d59b2a',pills:10,note:'10 comprimidos'},
 {file:'vidalista-40-mg',name:'VIDALISTA',dose:'40 mg',sub:'TADALAFILO',color:'#d59b2a',pills:10,note:'10 comprimidos'},
 {file:'vidalista-60-mg',name:'VIDALISTA',dose:'60 mg',sub:'TADALAFILO',color:'#d59b2a',pills:10,note:'10 comprimidos'},
 {file:'vidalista-80-mg',name:'VIDALISTA',dose:'80 mg',sub:'TADALAFILO',color:'#d59b2a',pills:10,note:'10 comprimidos'},
 {file:'kamagra-oral-jelly',name:'KAMAGRA',dose:'100 mg',sub:'ORAL JELLY · SILDENAFILO',color:'#0d9470',pills:0,note:'7 sobres'},
 {file:'super-kamagra',name:'SUPER KAMAGRA',dose:'100 + 60',sub:'SILDENAFILO + DAPOXETINA',color:'#0d9470',pills:8,note:'4 comprimidos'},
 {file:'vitamina-c',name:'VITAMINA C',dose:'1000 mg',sub:'CON VITAMINA C',color:'#e08a2c',pills:0,note:'60 comprimidos'},
 {file:'omega-3',name:'OMEGA 3',dose:'1000 mg',sub:'EPA + DHA',color:'#2b7a78',pills:0,note:'60 cápsulas'},
 {file:'magnesio',name:'MAGNESIO',dose:'375 mg',sub:'CITRATO DE MAGNESIO',color:'#6c63a8',pills:0,note:'90 comprimidos'}
];
const pill=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.45}" ry="${r}" fill="${c}" opacity=".92"/><path d="M${x-r*1.25} ${y} h${r*2.5}" stroke="#fff" stroke-opacity=".55" stroke-width="${r*.16}"/>`;
for(const p of products){
  const c=p.color;
  const pills=Array.from({length:p.pills||6},(_,i)=>pill(170+(i%5)*115, 640+Math.floor(i/5)*74, 26, c)).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef7fc"/><stop offset="1" stop-color="#dcecf5"/></linearGradient>
    <linearGradient id="box" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#f5f7f8"/></linearGradient>
    <filter id="sh" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#071d2a" flood-opacity=".18"/></filter>
  </defs>
  <rect width="800" height="800" fill="url(#bg)"/>
  <circle cx="690" cy="110" r="170" fill="${c}" opacity=".08"/>
  <circle cx="90" cy="700" r="190" fill="${c}" opacity=".07"/>
  <g filter="url(#sh)" transform="rotate(-7 400 360)">
    <rect x="168" y="120" width="464" height="470" rx="26" fill="url(#box)" stroke="#d6e2e7" stroke-width="3"/>
    <rect x="168" y="120" width="464" height="18" rx="9" fill="${c}"/>
    <rect x="208" y="175" width="84" height="84" rx="20" fill="${c}"/>
    <path d="M234 232c0-25 19-43 45-43h21v23h-19c-12 0-21 9-21 21v23h-26v-24z" fill="#fff"/><circle cx="273" cy="232" r="12" fill="#f3f0e8"/>
    <text x="312" y="213" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="#0b2638">${p.name.split(' ')[0]}</text>
    <text x="312" y="242" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="600" fill="#5f7078">PARAFARMACIA · INFORMACIÓN</text>
    <text x="208" y="340" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="800" fill="#0b2638">${p.dose}</text>
    <text x="208" y="378" font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700" letter-spacing="1.4" fill="${c}">${p.sub}</text>
    <rect x="208" y="416" width="384" height="2" fill="#e3eaec"/>
    <text x="208" y="462" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#0b2638">${p.name}</text>
    <text x="208" y="496" font-family="Arial, Helvetica, sans-serif" font-size="19" fill="#5f7078">${p.note}</text>
    <rect x="208" y="526" width="146" height="34" rx="17" fill="${c}" opacity=".12"/>
    <text x="281" y="549" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" fill="${c}">USO INFORMATIVO</text>
  </g>
  <g transform="translate(0 -10)">${pills}</g>
  <text x="400" y="766" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#5f7078">Imagen ilustrativa · sin logo de fabricante</text>
</svg>`;
  await fs.writeFile(path.join('public/images/products',p.file+'.svg'),svg);
}
const posts=[
 ['disfuncion-erectil','Salud sexual masculina','#0d9470'],
 ['que-es-sildenafilo','Sildenafilo','#1f6fb2'],
 ['que-es-viagra','Viagra','#2459a8'],
 ['tadalafilo','Tadalafilo','#d59b2a'],
 ['sildenafilo-vs-tadalafilo','Comparativas','#0d9470'],
 ['cialis-vs-viagra','Comparativas','#1f6fb2'],
 ['kamagra-guia','Kamagra','#0d9470'],
 ['que-es-dapoxetina','Dapoxetina','#6c63a8'],
 ['salud-sexual-masculina','Salud sexual','#2b7a78'],
 ['cenforce-100-150-200','Guías de productos','#1f6fb2'],
 ['vidalista-20-40-60-80','Guías de productos','#d59b2a'],
 ['pastillas-para-la-ereccion','Tratamientos','#0d9470'],
 ['eyaculacion-precoz','Salud sexual','#6c63a8'],
 ['no-puedo-mantener-la-ereccion','Salud sexual','#2b7a78'],
 ['como-mejorar-la-ereccion','Bienestar','#0d9470'],
 ['problemas-de-ereccion-a-los-50','Salud sexual','#2459a8'],
 ['testosterona-baja-en-hombres','Hormonas','#d59b2a'],
 ['mejor-viagra-generico','Guías de productos','#1f6fb2'],
 ['sildenafilo-efectos-secundarios','Sildenafilo','#0d9470']
];
for(const [slug,label,c] of posts){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b2638"/><stop offset="1" stop-color="${c}"/></linearGradient><pattern id="p" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0v64" fill="none" stroke="#fff" stroke-opacity=".08"/></pattern></defs>
  <rect width="1200" height="800" fill="url(#g)"/><rect width="1200" height="800" fill="url(#p)"/>
  <circle cx="1040" cy="130" r="220" fill="#fff" opacity=".07"/><circle cx="160" cy="720" r="300" fill="#fff" opacity=".05"/>
  <path d="M820 210c-70 0-126 56-126 126v120h126v-86h-50c0-40 32-72 72-72h28V210h-50z" fill="#16a47a" opacity=".95"/>
  <circle cx="870" cy="500" r="60" fill="#f3f0e8" opacity=".95"/>
  <text x="90" y="560" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" letter-spacing="3" fill="#78e2b5">${label.toUpperCase()}</text>
  <text x="90" y="650" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="800" fill="#fff">Meravia Farma</text>
  <text x="90" y="700" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#dcece7">Guías de salud sexual masculina</text>
</svg>`;
  await fs.writeFile(path.join('public/images/blog',slug+'.svg'),svg);
}
console.log('assets written',products.length,posts.length);
