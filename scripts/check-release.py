import datetime as dt
import os, tempfile, shutil, json, runpy
from pathlib import Path
prepare=runpy.run_path('scripts/publish.py')['prepare']
root=Path.cwd()
with tempfile.TemporaryDirectory() as folder:
    os.chdir(folder)
    Path('posts').mkdir()
    shutil.copy(root/'posts/2026-12-28.json','posts')
    Path('queue').mkdir()
    draft=json.loads((root/'queue/001-sleeve.json').read_text())
    for i in range(2):
        Path(f'queue/{i}.json').write_text(json.dumps({k:v+str(i) if k in ('slug','title','desc','seo_title') else v for k,v in draft.items()}))
    for when, count in [('2026-12-30T23:59',1),('2026-12-31T09:59',1),('2026-12-31T10:00',2),('2026-12-31T10:01',2),('2027-01-02T22:00',2),('2027-01-03T10:00',3)]:
        prepare(dt.datetime.fromisoformat(when))
        assert len(list(Path('posts').glob('*.json'))) == count
    assert json.loads(Path('posts/2027-01-03.json').read_text())['slug']==draft['slug']+'1'
    os.chdir(root)
print('Passed three-day scheduling, duplicate run and year rollover tests')
