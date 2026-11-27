from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
nav=soup.find('nav',{'aria-label':'Categorías de productos'})
print(nav.prettify()[:4000])
print('---- announcement ----')
div=soup.body.find_all(recursive=False)[3]
print(div.prettify()[:3000])
