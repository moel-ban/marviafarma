from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
for h2 in soup.find_all(['h2']):
    t=h2.get_text(' ',strip=True)
    print('H2:',t)
    sec=h2.find_parent('section')
    print('   sec', (sec.get('class') if sec else None))
