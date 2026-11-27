from bs4 import BeautifulSoup
from pathlib import Path
import re, json
files = {
 'catalog':'parafarmacia.html',
 'category':'parafarmacia/viagra-generico.html',
 'product':'parafarmacia/viagra-generico/cenforce-100-mg.html',
 'cart':'carrito.html',
 'checkout':'checkout.html',
 'search':'search_q_cenforce.html',
 'help':'ayuda.html',
 'about':'quienes-somos.html',
 'contact':'contacto.html',
 'blog':'consejos.html',
 'article':'consejos/disfuncion-erectil.html',
 'admin':'admin.html'
}
for key,name in files.items():
    p=Path('_reference/pages')/name
    if not p.exists(): continue
    soup=BeautifulSoup(p.read_text(encoding='utf-8',errors='ignore'),'lxml')
    for t in soup(['script','style','noscript']): t.decompose()
    # remove cookie banner text from main? keep
    text=soup.get_text('\n')
    lines=[re.sub(r'\s+',' ',l).strip() for l in text.splitlines()]
    lines=[l for l in lines if l]
    out=[]
    prev=None
    for l in lines:
        if l!=prev: out.append(l)
        prev=l
    Path(f'_reference/{key}.txt').write_text('\n'.join(out),encoding='utf-8')
    print(key, len(out), 'lines')
