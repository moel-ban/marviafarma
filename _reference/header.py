from bs4 import BeautifulSoup
from pathlib import Path
import re
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
h=soup.find('header')
print(h.prettify()[:9000])
