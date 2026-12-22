"""Turns script notes in campaignPosts.js into Buzz and Hex conversations and removes video production notes.
Runs after build_campaign_posts.py. Safe to run twice."""
import json, re, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from dialogues import D, SHORTCUT, SHORTCUT_TEXT, OPENING, PREVIEW
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'src', 'content', 'seo', 'campaignPosts.js')
src = open(OUT, encoding='utf-8').read()
head, data = src.split('export const campaignPosts = ', 1)
posts = json.loads(data.rstrip().rstrip(';'))
WHO = {'B': 'buzz', 'H': 'hex'}
def chat(s): return {'chat': [{'who': WHO[m[0]], 'text': m[2:].strip()} for m in s.split('|')]}
STEPS = r'(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)'
def tidy(t):
    if not t: return t
    for a, b in [
        (r'\s*(New Hex & Buzz Setups episode, checklist included|Checklist included|Checklist and Get Your IT Roadmap at unifiedhive\.com|Get Your IT Roadmap(:| at) unifiedhive\.com|Free checklist at unifiedhive\.com|Schedule a call(:| at) unifiedhive\.com( and get the checklist)?|Schedule a call)\.?(?=\s|$)', ''),
        (r'\s*(—|,)\s*' + STEPS + r' steps in \d+ (seconds|s)\b', ''), (r'(?i)\s*\b' + STEPS + r' steps in \d+ seconds\.', ''),
        (r' in \d+ (seconds|s)\b', ''), (r'(?<=\.) \d+ s\.', ''), (r', \d+ min( \d+ s)?, tested end to end', ''), (r', tested end to end', ''),
        (r' in \d+ min( \d+ s)?(?=:)', ''), (r'In \d+ min( \d+ s)?, Hex', 'Hex'), (r'\bIn S-\d\d, ', ''), (r', \d+ min( \d+ s)?(?=\.)', ''),
        (r'Our new Hex & Buzz Setup ', 'This Hex and Buzz guide '), (r'a live-style review', 'a review'), (r'; serial numbers blurred on screen', ''),
        (r'; blur (names in any recording|the tenant ID on screen)', ''), (r'every policy in this episode', 'every policy in this guide'),
        (r'[;,]? ?(so )?(confirm|re-check)[^.;]*before recording', ''), (r'\s*Not shown:[^.]*\.', '')]:
        t = re.sub(a, b, t)
    return re.sub(r'\s+', ' ', t).strip()
def deep(x):
    if isinstance(x, str): return tidy(x)
    if isinstance(x, list): return [deep(i) for i in x]
    if isinstance(x, dict): return {k: (v if k in ('chat',) else deep(v)) for k, v in x.items()}
    return x
for p in posts:
    code, body, new = p['code'], p['body'], []
    lines = list(D.get(code, [])); section = ''
    for i, b in enumerate(body):
        if 'h2' in b: section = b['h2']
        t = b.get('p', '')
        m = re.match(r'Buzz asks: “(.+)” Hex answers: “(.+)”$', t)
        if i == 0 and m:
            new.append(chat(OPENING[code]) if code in OPENING else {'chat': [{'who': 'buzz', 'text': m[1]}, {'who': 'hex', 'text': m[2]}]}); continue
        if section.startswith('The walkthrough') and t and 'ol' in body[i-1]:
            new.append(chat(lines.pop(0))); continue
        m = re.match(r'Buzz wants to cut a corner: “(.+?)” (.+)$', t)
        if m:
            new += [{'chat': [{'who': 'buzz', 'text': SHORTCUT.get(code, m[1])}]}, {'p': SHORTCUT_TEXT.get(code, m[2])}]; continue
        if section == 'Preview features' and t: b = {'p': PREVIEW[code] + ' Preview features can change, so check the current status before you rely on them.'}
        new.append(b)
    if any('p' in b and re.match(r'Buzz (asks|wants)', b['p']) for b in body): assert not lines, (code, lines)
    # a tagline that only repeats the intro adds nothing
    if len(new) > 2 and 'p' in new[1] and 'p' in new[2]:
        sub = tidy(new[2]['p']).rstrip('.')
        said = (new[1]['p'] + ' ' + ' '.join(c['text'] for c in new[0].get('chat', []))).lower()
        if not sub or all(s.strip().lower() in said for s in re.split(r'[.:]', sub) if s.strip()): new.pop(2)
        else: new[2]['p'] = sub + '.'
    p['body'] = deep(new)
    for f in p['faqs']:
        if 'generally available' in f['q']:
            if code == 'G-03': f['a'] = 'Yes, for the steps in this guide when it was checked in late November 2026. Passkey profiles, synced passkeys and security-key provisioning through Microsoft Graph are not covered here.'
            elif code in PREVIEW: f['a'] = 'Not all of it. ' + PREVIEW[code]
            else:
                a = re.sub(r'^None\s*(?:shown)?\s*(?:—|:)\s*', '', f['a']); f['a'] = a if a.startswith('Yes') else 'Yes. ' + a[0].upper() + a[1:]
    p['faqs'] = deep(p['faqs']); p['excerpt'] = tidy(p['excerpt']); p['metaDescription'] = tidy(p['metaDescription']); p.pop('length', None)
open(OUT, 'w', encoding='utf-8').write(head + 'export const campaignPosts = ' + json.dumps(posts, ensure_ascii=False, indent=1) + ';\n')
print(len(posts), 'posts polished')
