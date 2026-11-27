from bs4 import BeautifulSoup
from pathlib import Path
import re
for name in ['dapoxetina','kamagra','cialis-generico']:
 p=Path('_reference/pages/parafarmacia')/(name+'.html')
 soup=BeautifulSoup(p.read_text(encoding='utf-8',errors='ignore'),'lxml')
 for t in soup(['script','style','noscript']): t.decompose()
 lines=[re.sub(r'\s+',' ',l).strip() for l in soup.get_text('\n').splitlines() if l.strip()]
 out=[];prev=None
 for l in lines:
  if l!=prev: out.append(l)
  prev=l
 print('\n###',name)
 print('\n'.join(out[20:90]))
