import fs from 'node:fs/promises';
import path from 'node:path';
const base='https://meraviafarma.com';
const sm=await (await fetch(base+'/sitemap.xml')).text();
const urls=[...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const out=[];
for (const url of urls) {
  try {
    const res=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36'}});
    const html=await res.text();
    let name=url.replace(base,'').replace(/^\//,'').replace(/\/$/,'')||'home';
    name=name.replace(/[?&=]/g,'_');
    const dest=path.join('_reference/pages',name+'.html');
    await fs.mkdir(path.dirname(dest),{recursive:true});
    await fs.writeFile(dest,html);
    out.push({url,status:res.status,bytes:html.length});
  } catch(e){out.push({url,error:String(e)})}
}
console.log(JSON.stringify(out,null,2));
