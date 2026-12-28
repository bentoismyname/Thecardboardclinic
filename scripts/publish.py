"""Prepare exactly one new dated blog record, never more than once in three days."""
import json, runpy, sys, os
from pathlib import Path
from datetime import datetime, timedelta

lib = runpy.run_path('scripts/post_records.py')
def prepare(now, preview=False):
    files = sorted(Path('posts').glob('*.json'))
    posted = [json.loads(f.read_text()) for f in files]
    day = now.date()
    last = max(datetime.fromisoformat(p['published']).date() for p in posted)
    used = {p['slug'] for p in posted}
    drafts = [json.loads(f.read_text()) for f in sorted(Path('queue').glob('*.json'))]
    remaining = [p for p in drafts if p['slug'] not in used]
    print('Queue remaining:',len(remaining),'Last publication:',last)
    if day < last + timedelta(days=3) or now.hour < 10:
        print('No release due')
        return
    if preview and not remaining:
        return
    if not remaining:
        raise ValueError('No unpublished drafts. Refill queue.')
    record = dict(remaining[0],published=day.isoformat())
    lib['validate'](record,posted)
    path = Path('posts') / (day.isoformat()+'.json')
    with path.open('x',encoding='utf8') as out:
        json.dump(record,out,indent=2,ensure_ascii=False)
        out.write('\n')
    print('Selected',path, record['slug'])
    return path

if __name__=='__main__':
    now = datetime.now(lib['SG'])
    if '--preview' in sys.argv:
        latest = max(datetime.fromisoformat(f.stem) for f in Path('posts').glob('*.json'))
        now = (latest+timedelta(days=3)).replace(hour=10)
    preview = '--preview' in sys.argv
    path = prepare(now, preview)
    if path and preview:
        import subprocess
        # Render all pending articles only in the disposable CI checkout.
        # A normal scheduled release still selects just one record.
        if os.environ.get('GITHUB_EVENT_NAME') == 'push':
            while True:
                now += timedelta(days=3)
                following = prepare(now, True)
                if not following:
                    break
                path = following
        subprocess.run([sys.executable,'-I','scripts/blog.py','--preview',path.stem],check=True)
    if path and os.environ.get('GITHUB_OUTPUT') and '--preview' not in sys.argv:
        with open(os.environ['GITHUB_OUTPUT'],'a') as out:
            print('record='+str(path),file=out)
