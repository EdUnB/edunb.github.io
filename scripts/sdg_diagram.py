"""Static, accessible SDG model; the browser adds optional motion and exploration."""
from html import escape
from math import sin, cos, pi
from pathlib import Path
import re

LAYERS={'biosphere':[6,13,14,15],'society':[1,2,3,4,5,7,11,16],'economy':[8,9,10,12],'partnership':[17]}
GEOMETRY={'biosphere':(285,85,220,65,530),'society':(220,65,145,43,340),'economy':(145,43,55,16,175)}
POSITIONS={1: (55, 295), 2: (675, 295), 3: (765, 295), 4: (675, 390), 5: (765, 390), 6: (765, 500), 7: (145, 295), 8: (120, 160), 9: (215, 160), 10: (605, 160), 11: (55, 390), 12: (700, 160), 13: (765, 600), 14: (55, 500), 15: (55, 600), 16: (145, 390), 17: (410, 55)}
DISC_THICKNESS=18.9  # Approved baseline 18, increased by exactly 5%.
DISPLAY_PALETTES={'biosphere':['#275E50','#397665','#5A917C','#83AD91'],'society':['#336B68','#437B73','#548A7E','#679B8C','#7CAA98','#91B9A5','#AACAB5','#C2DAC5'],'economy':['#3F725A','#639175','#8DAE8C','#B6CBA8']}
LANGS={'en','pt','fr','zh'}

def validate(catalog,site):
    if not isinstance(catalog,dict) or set(catalog)!={'goals','sources'} or not isinstance(catalog['goals'],list):raise ValueError('Invalid SDG catalog')
    if [g.get('id') for g in catalog['goals']]!=list(range(1,18)):raise ValueError('SDGs require all 17 ordered goals once')
    for goal in catalog['goals']:
        if set(goal)!={'id','layer','color','name','icons','url'}:raise ValueError('SDG catalog must not infer personal associations')
        if goal['id'] not in LAYERS.get(goal['layer'],[]):raise ValueError('Invalid SDG layer')
        if not re.fullmatch(r'#[0-9A-F]{6}',goal['color']):raise ValueError('Invalid SDG colour')
        if set(goal['name'])!=LANGS or any(not isinstance(v,str) or not v.strip() for v in goal['name'].values()):raise ValueError('SDG names need four languages')
        if goal['url']!=f"https://sdgs.un.org/goals/goal{goal['id']}":raise ValueError('Invalid official SDG URL')
        if set(goal['icons'])!=LANGS:raise ValueError('SDG icons need four languages')
        for lang,src in goal['icons'].items():
            if src!=f"assets/sdgs/{lang}/{goal['id']}.png" or not (Path(site)/src).is_file() or not (Path(site)/src).read_bytes().startswith(b'\x89PNG\r\n\x1a\n'):raise ValueError('Invalid local SDG icon')
    if set(catalog['sources'])!={'model','goals','icons','portuguese_icons'} or any(not isinstance(v,str) or not v.startswith('https://') for v in catalog['sources'].values()):raise ValueError('Invalid SDG sources')
    return catalog

def point(rx,ry,angle):return rx*cos(angle*pi/180),ry*sin(angle*pi/180)
def xy(point):return f'{point[0]:.3f} {point[1]:.3f}'
def shade(color):return '#'+''.join(f'{round(int(color[i:i+2],16)*.72):02x}' for i in (1,3,5))
def ring(goals,geometry):
    rx,ry,irx,iry,y=geometry;tops=[];sides=[];cavities=[]
    for i,goal in enumerate(goals):
        color=DISPLAY_PALETTES[goals[0]['layer']][i]
        start=i*360/len(goals);end=(i+1)*360/len(goals);outer1=point(rx,ry,start);outer2=point(rx,ry,end);inner1=point(irx,iry,start);inner2=point(irx,iry,end)
        d=f'M {xy(outer1)} A {rx} {ry} 0 0 1 {xy(outer2)} L {xy(inner2)} A {irx} {iry} 0 0 0 {xy(inner1)} Z'
        tops.append(f'<path d="{d}" fill="{color}" stroke="#f5f7f4" stroke-width="1.5"/>')
        if start<180:
            a=point(rx,ry,min(end,180));b=point(rx,ry,start)
            d=f'M {xy(b)} A {rx} {ry} 0 0 1 {xy(a)} L {a[0]:.3f} {a[1]+DISC_THICKNESS:.3f} A {rx} {ry} 0 0 0 {b[0]:.3f} {b[1]+DISC_THICKNESS:.3f} Z'
            sides.append(f'<path d="{d}" fill="{shade(color)}"/>')
        if end>180:
            a=point(irx,iry,end);b=point(irx,iry,max(start,180))
            d=f'M {xy(b)} A {irx} {iry} 0 0 1 {xy(a)} L {a[0]:.3f} {a[1]+DISC_THICKNESS:.3f} A {irx} {iry} 0 0 0 {b[0]:.3f} {b[1]+DISC_THICKNESS:.3f} Z'
            cavities.append(f'<path class="sdg-inner-wall" d="{d}" fill="{shade(shade(color))}"/>')
    return ''.join(sides+cavities+tops)

def validate_highlights(highlights):
    ids=highlights.get('approved_goals') if isinstance(highlights,dict) else None
    if set(highlights or {})!={'approved_goals'} or not isinstance(ids,list) or any(type(n) is not int or not 1<=n<=17 for n in ids) or len(set(ids))!=len(ids):
        raise ValueError('Invalid approved SDG highlights')
    return ids

def validate_contributions(catalog,highlights):
    if not isinstance(catalog,dict) or set(catalog)!={'items'} or not isinstance(catalog['items'],list) or [r.get('id') for r in catalog['items']]!=list(range(1,18)):
        raise ValueError('SDG explanations require all 17 goals')
    approved=set(validate_highlights(highlights))
    for row in catalog['items']:
        expected={'id','description'}|({'contribution'} if row['id'] in approved else set())
        if set(row)!=expected:raise ValueError('Personal SDG text requires owner confirmation')
        for field in expected-{'id'}:
            if not isinstance(row[field],dict) or set(row[field])!=LANGS or any(not isinstance(v,str) or not v.strip() for v in row[field].values()):raise ValueError('SDG editorial text needs four languages')
    return catalog

def render(catalog,translations,highlights=None,exploration=None):
    approved=validate_highlights(highlights) if highlights is not None else []
    t=translations['en'];esc=escape
    parts=['<svg class="sdg-cake" viewBox="0 0 820 680" aria-hidden="true" focusable="false"><g class="sdg-axis"><path d="M410 95V650"/><path d="m405 102 5-8 5 8m-10 540 5 8 5-8"/></g>']
    for layer,geometry in GEOMETRY.items():
        key='sdg'+layer.title()
        parts.append(f'<g data-sdg-tier="{layer}" transform="translate(410 {geometry[4]})">'+ring([g for g in catalog['goals'] if g['layer']==layer],geometry)+f'<text class="sdg-tier-label" x="0" y="6" text-anchor="middle" data-i18n="{key}">{esc(t[key])}</text></g>')
    parts.append('</svg>')
    for i,goal in enumerate(catalog['goals']):
        x,y=POSITIONS[goal['id']];label=t['sdgGoalLabel'].format(number=goal['id'],goal=goal['name']['en'])
        parts.append(f'<a class="sdg-goal{' is-approved' if goal['id'] in approved else ''}" data-sdg-goal="{goal["id"]}" data-sdg-layer="{goal["layer"]}" href="{goal["url"]}" target="_blank" rel="noopener noreferrer" aria-label="{esc(label,quote=True)}" title="{esc(label,quote=True)}" style="--goal-x:{x/820*100:.4f}%;--goal-y:{y/680*100:.4f}%;--mobile-col:{i%4};--mobile-row:{i//4}"><img src="{goal["icons"]["en"]}" alt="" width="64" height="64" loading="lazy" decoding="async"></a>')
    index='<details class="sdg-goal-index"><summary data-i18n="sdgGoalIndex">'+esc(t['sdgGoalIndex'])+'</summary><div>'+''.join(f'<a href="{g["url"]}" data-sdg-select="{g["id"]}" target="_blank" rel="noopener noreferrer"><b>{g["id"]:02}</b><span data-sdg-name="{g["id"]}">{esc(g["name"]["en"])}</span></a>' for g in catalog['goals'])+'</div></details>'

    markup='<section id="sustainable-development" class="section sdg-section" aria-labelledby="sdg-title"><div class="container"><div class="section-intro"><div><p class="overline" data-i18n="sdgOverline">'+esc(t['sdgOverline'])+'</p><h2 class="section-heading" id="sdg-title"><span data-i18n="sdgHeadingA">'+esc(t['sdgHeadingA'])+'</span><br><span class="accent" data-i18n="sdgHeadingB">'+esc(t['sdgHeadingB'])+'</span></h2></div><p class="section-aside" data-i18n="sdgIntro">'+esc(t['sdgIntro'])+'</p></div><div class="sdg-controls"><p id="sdg-phase" role="status" aria-live="polite" data-i18n="sdgOpenPhase">'+esc(t['sdgOpenPhase'])+'</p><div><button id="sdg-pause" type="button" aria-pressed="false" hidden>'+esc(t['sdgPause'])+'</button><button id="sdg-replay" type="button" data-i18n="sdgReplay" hidden>'+esc(t['sdgReplay'])+'</button></div></div><p class="sdg-highlight-legend" data-i18n="sdgHighlightLegend">'+esc(t['sdgHighlightLegend'])+'</p><div class="sdg-layout"><div class="sdg-stage" aria-label="'+esc(t['sdgAria'],quote=True)+'" data-i18n-aria-label="sdgAria" data-phase="open">'+''.join(parts)+'</div><div class="sdg-information"><div id="sdg-panel" class="sdg-panel" aria-live="polite" aria-atomic="true"><p class="overline" data-i18n="sdgPanelLabel">'+esc(t['sdgPanelLabel'])+'</p><img id="sdg-selected-icon" class="sdg-selected-icon" alt="" width="112" height="112" hidden><h3 tabindex="-1" id="sdg-panel-title" data-i18n="sdgAllTitle">'+esc(t['sdgAllTitle'])+'</h3><p id="sdg-panel-description" data-i18n="sdgAllDesc">'+esc(t['sdgAllDesc'])+'</p><div id="sdg-contribution" hidden><h4 data-i18n="sdgContributionTitle">'+esc(t['sdgContributionTitle'])+'</h4><p id="sdg-contribution-text"></p></div><a id="sdg-official-goal" class="editorial-link" target="_blank" rel="noopener noreferrer" hidden data-i18n="sdgReadGoal">'+esc(t['sdgReadGoal'])+'</a></div></div></div>'+index+'<details class="sdg-sources"><summary data-i18n="sdgSources">'+esc(t['sdgSources'])+'</summary><p><a href="'+catalog['sources']['model']+'" target="_blank" rel="noopener noreferrer" data-i18n="sdgSourceModel">'+esc(t['sdgSourceModel'])+'</a></p><p><a href="'+catalog['sources']['icons']+'" target="_blank" rel="noopener noreferrer" data-i18n="sdgSourceIcons">'+esc(t['sdgSourceIcons'])+'</a> · <a href="'+catalog['sources']['goals']+'" target="_blank" rel="noopener noreferrer">United Nations SDGs</a></p><p class="sdg-notice" data-i18n="sdgNotice">'+esc(t['sdgNotice'])+'</p></details></div></section>'

    if exploration:
        row=exploration['items'][5];goal=catalog['goals'][5]
        markup=markup.replace('data-i18n="sdgAllTitle">'+esc(t['sdgAllTitle']), '>'+esc(t['sdgGoalLabel'].format(number=6,goal=goal['name']['en'])))
        markup=markup.replace('data-i18n="sdgAllDesc">'+esc(t['sdgAllDesc']), '>'+esc(row['description']['en']))
        markup=markup.replace('id="sdg-selected-icon" class="sdg-selected-icon" alt=""', 'id="sdg-selected-icon" class="sdg-selected-icon" src="'+goal['icons']['en']+'" alt="'+esc(goal['name']['en'],quote=True)+'"').replace('height="112" hidden','height="112"')
        markup=markup.replace('id="sdg-contribution" hidden','id="sdg-contribution"').replace('<p id="sdg-contribution-text"></p>','<p id="sdg-contribution-text">'+esc(row['contribution']['en'])+'</p>')
        markup=markup.replace('id="sdg-official-goal"','href="'+goal['url']+'" id="sdg-official-goal"').replace('noreferrer" hidden data-i18n="sdgReadGoal"','noreferrer" data-i18n="sdgReadGoal"')
    return markup
