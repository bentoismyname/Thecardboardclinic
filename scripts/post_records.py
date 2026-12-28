"""Load plain article records. Templates own all executable markup."""
import json
import re
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from html.parser import HTMLParser

IMAGES = {
    "holder": ("/assets/collector-workbench.webp", (736, 482), "Illustration of a collector holding a card in a rigid holder"),
    "inspection": ("/assets/portfolio-hero.webp", (1672, 941), "A card under a digital microscope at the Cardboard Clinic workbench"),
    "dent": ("/assets/cases/case-02-before.webp", (534, 788), "Dent near the edge of a Pokémon card before treatment"),
    "crease": ("/assets/cases/case-03-before.webp", (534, 788), "Fine crease below the Pokémon logo before treatment"),
}
SG = timezone(timedelta(hours=8))

class Body(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.links = set()
        self.headings = 0

    def handle_starttag(self, tag, attrs):
        if tag == 'a' and len(attrs) == 1 and attrs[0][0] == 'href' and re.fullmatch(r'/(?:[a-z0-9-]+/)+', attrs[0][1] or ''):
            self.links.add(attrs[0][1])
        elif tag not in ('h2','p','strong','em','ol','ul','li') or attrs:
            raise ValueError('Unsafe or unsupported article markup')
        self.stack.append(tag)
        self.headings += tag == 'h2'

    def handle_endtag(self, tag):
        if not self.stack or self.stack.pop() != tag:
            raise ValueError('Unbalanced article markup')

def validate(p, previous):
    fields = 'slug published title seo_title desc kicker lede image'.split()
    if set(p) != set(fields + ['body','faq']):
        raise ValueError('Unexpected article fields')
    def plain(s):
        return isinstance(s,str) and s.strip() and not re.search(r'[<>\x00-\x1f]',s)
    if not all(plain(p[k]) for k in fields) or not re.fullmatch('[a-z0-9]+(-[a-z0-9]+)*',p['slug']):
        raise ValueError('Invalid article metadata')
    if any(p[k].casefold() == old[k].casefold() for old in previous for k in ('slug','title','seo_title','desc')):
        raise ValueError('Duplicate article')
    if not isinstance(p['faq'],list) or len(p['faq']) < 2 or not all(isinstance(q,list) and len(q)==2 and all(map(plain,q)) for q in p['faq']):
        raise ValueError('Invalid FAQ')
    if not isinstance(p['body'],list):
        raise ValueError('Expected a list of HTML blocks')
    body = '\n'.join(p['body'])
    if re.search(r'<(?!/?(?:p|h2|ul|ol|li|strong|em|a)>|a href="/[a-z0-9/-]+">)',body):
        raise ValueError('Invalid HTML')
    parser = Body()
    parser.feed(body)
    parser.close()
    if parser.stack or parser.headings < 2 or len(parser.links)<2 or len(body.split()) < 180:
        raise ValueError('Article needs complete sections, useful details and relevant links')
    image,size,alt = IMAGES[p['image']]
    return dict(p,body='\n'+body+'\n',image=image,size=size,alt=alt)

def records(base, today=None):
    today = today or datetime.now(SG).date()
    posts = base.copy()
    for f in sorted(Path('posts').glob('*.json')):
        p = json.loads(f.read_text(encoding='utf8'))
        published = date.fromisoformat(p['published'])
        last = max(date.fromisoformat(o['published']) for o in posts)
        if f.stem != published.isoformat() or published > today or published < last + timedelta(days=3):
            raise ValueError('Check filename, Singapore publication date and three-day gap')
        posts.insert(0,validate(p,posts))
    return posts
