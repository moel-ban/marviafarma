from bs4 import BeautifulSoup
from pathlib import Path
import re, json
paths=list(Path('_reference/pages/parafarmacia').glob('*/*.html'))
for p in paths:
    soup=BeautifulSoup(p.read_text(encoding='utf-8',errors='ignore'),'lxml')
    for t in soup(['script','style','noscript']): t.decompose()
    text='\n'.join(re.sub(r'\s+',' ',l).strip() for l in soup.get_text('\n').splitlines() if l.strip())
    lines=text.splitlines()
    # dedupe
    out=[]; prev=None
    for l in lines:
        if l!=prev: out.append(l)
        prev=l
    print('\n###',p)
    print('\n'.join(out[26:70]))
