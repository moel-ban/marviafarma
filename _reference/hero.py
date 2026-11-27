from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
h1=soup.find('h1')
print(h1.find_parent('section').prettify()[:6000] if h1 and h1.find_parent('section') else h1)
