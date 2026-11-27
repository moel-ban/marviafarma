from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
div=soup.body.find_all(recursive=False)[6]
print(div.name, (div.get('class') or []))
print(div.prettify()[:4000])
