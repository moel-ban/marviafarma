from bs4 import BeautifulSoup
from pathlib import Path
import re, json
for p in sorted(Path('_reference/pages/parafarmacia').glob('*/*.html')):
    soup=BeautifulSoup(p.read_text(encoding='utf-8',errors='ignore'),'lxml')
    print('\n###',p.stem)
    for b in soup.find_all('button'):
        t=' '.join(b.get_text(' ',strip=True).split())
        if re.search(r'\b(Unidades|GRATIS|sobres)\b',t,re.I):
            print('BUTTON',t)
    # find price-ish strings around first form
    txt=soup.get_text('\n')
    prices=re.findall(r'\d+,\d{2}\s*€',txt)
    print('PRICES',list(dict.fromkeys(prices))[:20])
