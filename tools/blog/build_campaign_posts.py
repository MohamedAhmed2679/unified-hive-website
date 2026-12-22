"""Turn the All in One Hive video packages (G-xx short guides, S-xx setup walkthroughs)
into blog posts for src/content/seo/campaignPosts.js. Run: python tools/blog/build_campaign_posts.py <data dir>"""
import json, glob, re, sys, os
SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'src', 'content', 'seo', 'campaignPosts.js')
BAD = re.compile(r'\[PLACEHOLDER|hivelab|lab tenant|UH Lab|demo user', re.I)
def clean(s):
    s = re.sub(r'\s*\[Re-verify[^\]]*\]', '', s or '')
    s = re.sub(r'\s*(as summarised in Blog \d+\s*)?\[PLACEHOLDER[^\]]*\]', '', s)
    s = re.sub(r'\s*\((?:[HB]\d{2}[^)]*)\)', '', s)
    s = re.sub(r'\b(Hex|Buzz) [HB]\d{2}\b', r'\1', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s
def ok(s): return s and not BAD.search(s)
CAT = {**{c: 'Identity & Zero Trust' for c in ['G-01','G-02','G-03','G-18','S-01','S-12','S-13']},
       **{c: 'Devices & Intune' for c in ['G-04','G-05','G-06','G-13','G-14','G-15','S-02','S-03','S-08','S-16','S-17']},
       **{c: 'Copilot & Data Protection' for c in ['G-07','G-08','G-09','S-04','S-05','S-06']},
       **{c: 'Security Operations' for c in ['G-10','G-11','G-12','S-07','S-20']},
       **{c: 'Migration' for c in ['G-20','S-09','S-10']},
       **{c: 'Teams Phone' for c in ['G-16','S-11']},
       **{c: 'Automation & Power Platform' for c in ['G-17','S-14','S-15']},
       **{c: 'Licensing & Governance' for c in ['G-19','S-18','S-19']}}
def slugify(t): return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', t.lower())).strip('-')[:80]
def cut(t, n):
    if len(t) <= n: return t
    t = t[:n].rsplit(' ', 1)[0].rstrip(' ,;:—-')
    return t
def meta_title(t):
    t = re.sub(r'\s*\((\d+ (Parts?|Policies)[^)]*)\)', '', t)
    t = re.sub(r' — (Full Setup in \d+ Parts|\d+ Steps.*)$', '', t)
    t = cut(t, 58)
    return t + ' | Unified Hive' if len(t) <= 44 else t
def meta_desc(d, excerpt):
    base = clean(d['descriptions'].get('linkedin') or excerpt)
    base = re.sub(r'\s*(Book a Hive Health Check|#\w+).*$', '', base).replace('Hex builds it in 58 seconds: ', '')
    base = re.sub(r'([.!?] )([a-z])', lambda m: m.group(1) + m.group(2).upper(), base)
    if len(base) < 120: base = (base + ' ' + clean(d.get('logline'))).strip()
    return cut(base, 155) if len(base) > 155 else base
posts = []
for f in sorted(glob.glob(os.path.join(SRC, '[GS]-*.json'))):
    d = json.load(open(f, encoding='utf-8'))
    code, is_setup = d['code'], d['code'].startswith('S')
    title = clean(d['chosen_title'].split(' | ')[0])
    title = re.sub(r' — [^—]*\b(Seconds|Minutes|Min|Sec)\b[^—]*$', '', title)
    slug = slugify(d['title'])
    q = d.get('panel_quotes', {})
    body = []
    if q.get('Buzz') and q.get('Hex'):
        body.append({'p': f"Buzz asks: \u201c{clean(q['Buzz'])}\u201d Hex answers: \u201c{clean(q['Hex'])}\u201d"})
    intro = clean(d['descriptions'].get('linkedin') or d['logline'])
    intro = re.sub(r'\s*(Book a Hive Health Check|#\w+).*$', '', intro).strip()
    if ok(intro): body.append({'p': intro})
    sub = clean(d.get('subtitle'))
    if ok(sub): body.append({'p': sub})
    # what you need
    need = []
    if is_setup:
        for p in d.get('prerequisites', []):
            t = f"**{clean(p['item'])}:** {clean(p['detail'])}"
            if ok(t) and 'test identit' not in p['item'].lower(): need.append(t.replace('**', ''))
    else:
        lic = clean(d.get('licence'))
        if ok(lic): need.append('Licence and role: ' + lic)
    if need: body += [{'h2': 'What you need'}, {'ul': need}]
    # steps
    if is_setup:
        body.append({'h2': f"The walkthrough in {len(d['parts'])} parts"})
        for p in d['parts']:
            body.append({'h3': f"Part {p['n']}: {clean(p['title'])}"})
            if ok(clean(p.get('goal'))): body.append({'p': clean(p['goal'])})
            items = []
            for s in p.get('steps', []):
                t = clean(s['action']) + (f". Go to {clean(s['path'])}." if s.get('path') else '.') + (' ' + clean(s['detail']) if s.get('detail') else '')
                if ok(t): items.append(t)
            if items: body.append({'ol': items})
            bm = clean(p.get('buzz_moment'))
            if ok(bm): body.append({'p': bm})
    else:
        items = []
        for s in d.get('steps', []):
            t = clean(s['action']) + (f". Go to {clean(s['path'])}." if s.get('path') else '.') + (' ' + clean(s['detail']) if s.get('detail') else '')
            if ok(t): items.append(t)
        body += [{'h2': f"{len(items)} steps"}, {'ol': items}]
    kf = clean(d.get('key_fact'))
    if ok(kf): body += [{'h2': 'The one thing to remember'}, {'p': kf + '.'}]
    val = [f"{clean(v['test'])}: {clean(v['how'])} Expected: {clean(v['expected'])}" for v in d.get('validation', [])]
    val = [v for v in val if ok(v)]
    if val: body += [{'h2': 'Check that it worked'}, {'ul': val}]
    rb = [f"{clean(r['issue'])}: {clean(r['fix'])}" for r in d.get('rollback', [])]
    rb = [r for r in rb if ok(r)]
    if rb: body += [{'h2': 'If something goes wrong'}, {'ul': rb}]
    bs = d.get('buzz_shortcut')
    if bs and ok(clean(bs.get('result'))):
        m = re.search(r'[‘“](.+?)[’”](?=[\s.,;:—-]|$)', bs.get('attempt', ''))
        idea = f"Buzz wants to cut a corner: “{m.group(1)}” " if m else ''
        sent = [x for x in re.split(r'(?<=[.!?])\s+', clean(bs['result'])) if not re.search(r'STING|\b[BH]\d{2}\b|\b\d:\d\d\b|stutter|demo', x)]
        if sent: body += [{'h2': "Buzz's shortcut (don't do this)"}, {'p': idea + ' '.join(sent)}]
    prev = clean(d['verification'].get('preview_labels'))
    if prev and not prev.lower().startswith('none'):
        body += [{'h2': 'Preview features'}, {'p': prev + ' Preview features can change before general availability, so check the current status before you rely on them.'}]
    src = [f"[{clean(s['title'])}]({s['url']})" for s in d['verification'].get('sources', []) if s.get('url')]
    if src: body += [{'h2': 'Sources'}, {'p': 'Checked against Microsoft documentation in late November 2026. Microsoft 365 menus change often, so confirm each click path in your own tenant.'}, {'ul': src}]
    body.append({'p': 'Want this done for you? [Book a Hive Health Check](/book-demo) and Unified Hive will review your tenant and set it up safely.'})
    lic = clean(d.get('licence') or '')
    faqs = []
    if ok(lic): faqs.append({'q': 'Which licence do I need?', 'a': lic})
    faqs.append({'q': 'Is everything shown generally available?', 'a': prev if prev else 'Yes. Every feature shown was generally available when this guide was checked in late November 2026.'})
    excerpt = clean(d.get('logline'))[:220]
    posts.append({
        'slug': slug, 'path': f'/blog/{slug}', 'category': CAT.get(code, 'Microsoft 365'), 'date': '2026-12-21',
        'series': 'Hex & Buzz Setups' if is_setup else 'Hex Guides', 'code': code,
        'title': title, 'metaTitle': meta_title(title),
        'metaDescription': meta_desc(d, excerpt),
        'excerpt': excerpt, 'keywords': [h.lstrip('#') for h in d.get('hashtags', []) if h.lower() not in ('#hexguides', '#unifiedhive')],
        'length': d.get('length'), 'body': body, 'faqs': faqs, 'related': [],
    })
# related: two others in same category
SERVICE = {'Identity & Zero Trust': '/services/microsoft-365-security', 'Security Operations': '/services/microsoft-365-security',
           'Copilot & Data Protection': '/services/microsoft-365-security', 'Devices & Intune': '/services/managed-intune',
           'Automation & Power Platform': '/services/power-platform-development', 'Migration': '/services/microsoft-365-support',
           'Teams Phone': '/services/microsoft-365-support', 'Licensing & Governance': '/services/microsoft-365-support'}
for p in posts:
    p['related'] = [SERVICE[p['category']]] + [o['path'] for o in posts if o['category'] == p['category'] and o is not p][:3]
js = '// Generated by tools/blog/build_campaign_posts.py from the All in One Hive video packages. Do not edit by hand.\n'
js += 'export const campaignPosts = ' + json.dumps(posts, ensure_ascii=False, indent=1) + ';\n'
open(OUT, 'w', encoding='utf-8').write(js)
print(len(posts), 'posts', sum(len(json.dumps(p)) for p in posts) // 1024, 'KB')

import subprocess
subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'polish_campaign_posts.py')], check=True)
