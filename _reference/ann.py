from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
div=soup.body.find_all(recursive=False)[6]
for c in div.find_all(recursive=False)[:6]:
    print('CHILD',c.name,(c.get('class') or [])[:8])
    print(c.prettify()[:1800])
    print('======')
