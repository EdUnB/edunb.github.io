"""Reviewed career milestones, rendered statically for progressive enhancement."""
from html import escape
from pathlib import Path
import re

LANGS={'en','pt','fr','zh'}

def validate(catalog, site):
    if not isinstance(catalog,dict) or not isinstance(catalog.get('items'),list) or not catalog['items']:
        raise ValueError('Career requires milestones')
    ids=set();previous=0
    for item in catalog['items']:
        if not re.fullmatch(r'[a-z][a-z0-9-]*',item['id']) or item['id'] in ids:raise ValueError('Invalid career ID')
        ids.add(item['id'])
        start,end=item['start'],item['end']
        if type(start) is not int or not 1900<=start<=2100 or start<previous:raise ValueError('Career must be chronological')
        if end is not None and (type(end) is not int or not start<=end<=2100):raise ValueError('Invalid career period')
        previous=start
        for field in ('label','title','description'):
            if set(item[field])!=LANGS or any(not isinstance(v,str) or not v.strip() for v in item[field].values()):raise ValueError('Career requires four languages')
        for institution in item['institutions']:
            if not institution.get('name') or not re.fullmatch(r'assets/(?:institutions/)?[a-zA-Z0-9_-]+\.(?:png|jpg)',institution['logo']) or not (Path(site)/institution['logo']).is_file():raise ValueError('Invalid career institution logo')
    return catalog

def render(catalog,translations):
    t=translations['en'];rows=[]
    for index,item in enumerate(catalog['items']):
        period=str(item['start'])+'–'+(str(item['end']) if item['end'] is not None else t['careerPresent'])
        images=''.join('<img src="'+escape(i['logo'],quote=True)+'" alt="'+escape(i['name'],quote=True)+'" width="64" height="34" loading="lazy" decoding="async">' for i in item['institutions'])
        rows.append(f'<li class="career-stage" data-career-id="{item["id"]}" style="--stage:{index}"><p class="career-period">{escape(period)}</p><p class="career-label" data-career-field="label">{escape(item["label"]["en"])}</p><h4 data-career-field="title">{escape(item["title"]["en"])}</h4><p class="career-description" data-career-field="description">{escape(item["description"]["en"])}</p><div class="career-logos">{images}</div></li>')
    return '<div class="career-timeline" aria-labelledby="career-title"><div class="career-header"><h3 id="career-title" data-i18n="careerTitle">'+escape(t['careerTitle'])+'</h3><button type="button" id="career-replay" data-i18n="careerReplay" hidden>'+escape(t['careerReplay'])+'</button></div><div class="career-track"><svg class="career-line" viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M14 0 H986" pathLength="1"/></svg><ol class="career-stages">'+''.join(rows)+'</ol></div><p class="career-scale" data-i18n="careerScale">'+escape(t['careerScale'])+'</p></div>'
