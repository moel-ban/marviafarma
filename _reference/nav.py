from bs4 import BeautifulSoup
from pathlib import Path
soup=BeautifulSoup(Path('_reference/pages/home.html').read_text(encoding='utf-8',errors='ignore'),'lxml')
body=soup.body
# print direct children classes
for c in body.find_all(recursive=False):
    print(c.name, (c.get('class') or [])[:8], len(str(c)))
# find nav bar with categories
for nav in soup.find_all('nav'):
    print('NAV', nav.get('aria-label'), (nav.get('class') or [])[:6])
