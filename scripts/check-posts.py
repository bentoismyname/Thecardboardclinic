"""Test publication timing and bad records outside the source tree."""
import json, os, runpy, tempfile
from datetime import date
from pathlib import Path

records = runpy.run_path("scripts/post_records.py")["records"]
first = json.loads(Path('posts/2026-12-28.json').read_text())
with tempfile.TemporaryDirectory() as tmp:
    os.chdir(tmp)
    Path("posts").mkdir()
    def attempt(day, allowed=False, **changes):
        trial = dict(first, published=day, slug='test', title='Test', seo_title='Test', desc='Test')
        trial.update(changes)
        path = Path('posts', day+'.json')
        path.write_text(json.dumps(trial))
        try:
            assert records([first],date(2026,12,31))[0]['slug']=='test'
        except ValueError:
            if allowed:
                raise
        else:
            assert allowed, 'Invalid article accepted'
        finally:
            path.unlink()
    attempt('2026-12-30')
    attempt('2027-01-01')
    attempt('2026-12-31',True)
    attempt('2026-12-31',slug=first['slug'])
    attempt('2026-12-31',body=first['body']+['<script>alert(1)</script>'])
    attempt('2026-12-31',body=first['body']+['<a href="//outside.org/">bad</a>'])
print('Passed blog timing, duplicates and markup checks')
