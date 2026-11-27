from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
for h2 in soup.find_all('h2'):
    if 'Compra fácil' in h2.get_text():
        print(h2.find_parent('section').prettify()[:7000])
