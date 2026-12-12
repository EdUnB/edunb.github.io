"""Thematic static pages derived from the existing, approved section template."""
import re
from html import escape

PAGES = {
    'index.html': ('home', 'navHome', ['home']),
    'profile.html': ('profile', 'navProfile', ['about', 'network', 'awards', 'editorial', 'contact']),
    'research.html': ('research', 'navResearch', ['research', 'projects', 'publications']),
    'network.html': ('network', 'navNetworkPage', ['collaborations']),
    'supervision.html': ('education', 'navEducation', ['supervision']),
    'tools.html': ('tools', 'navTools', ['tools']),
    'sustainability.html': ('sustainability', 'navSDGs', ['sustainable-development']),
}
LABELS = {'about':'navAbout','network':'navNetwork','awards':'awTitle','editorial':'navEditorial',
          'contact':'navContact','research':'navResearchAreas','projects':'navProjects',
          'publications':'navPublications','collaborations':'navCollaborations',
          'supervision':'pageGraduate','undergraduate':'pageUndergraduate','alumni-title':'alumniTitle'}
SCRIPTS = {
    'home': {'research-network.js'},
    'sustainability': {'data/sdgs.js','sdg-cake.js'},
    'profile': {'data/career.js','career-timeline.js','data/editorial.js','editorial.js','data/awards.js','awards.js','data/publication-media.js'},
    'research': {'data/projects.js','project-cards.js','data/publications.js',
                 'site-data.js','data/scopus.js','scopus-metrics.js','data/publication-media.js','data/project-funders.js'},
    'network': {'data/collaborations.js','site-data.js','data/map-institutions.js','map-reveal.js'},
    'education': {'data/supervisions.js','supervisions.js','data/supervision-network.js','supervision-network.js'},
    'tools': {'data/tools.js','tools.js'},
}

def sections_from(html):
    body=re.search(r'<main\b[^>]*>(.*?)</main>',html,re.S).group(1)
    depth=0;result={};start=0
    for token in re.finditer(r'</?section\b[^>]*>',body):
        if token.group().startswith('</'):
            depth-=1
            if depth==0:
                section=body[start:token.end()]
                identifier=re.search(r'\bid="([^"]+)"',section.split('>',1)[0])
                if not identifier:raise ValueError('Top-level section needs an ID')
                result[identifier.group(1)]=section
        else:
            if depth==0:start=token.start()
            depth+=1
    if depth:raise ValueError('Unbalanced section template')
    expected={s for _,_,sections in PAGES.values() for s in sections}
    if set(result)!=expected:raise ValueError('Review page ownership for changed sections')
    return result

def render_pages(html,site_url,translations,tools=None):
    sections=sections_from(html)
    owners={section:filename for filename,(_,_,items) in PAGES.items() for section in items}
    owners.update({'undergraduate':'supervision.html','alumni-title':'supervision.html','scopus-impact':'research.html'})
    pages={}
    for filename,(page,key,items) in PAGES.items():
        nav='<nav class="nav" id="primary-nav" aria-label="Primary navigation" data-i18n-aria-label="ariaNav">'
        for target,(_,label,_) in PAGES.items():
            active=' aria-current="page"' if filename==target else ''
            nav+=f'<a href="{target}" data-i18n="{label}"{active}>{translations["en"][label]}</a>'
        nav+='</nav>'
        content='\n'.join(sections[item] for item in items)
        title_key='networkPageTitle' if page=='network' else key
        if page=='network':
            scope=f'<p class="network-scope" data-i18n="collabIntro">{translations["en"]["collabIntro"]}</p>'
            content=re.sub(r'<div class="section-intro collab-intro">.*?</div>\s*<div class="map-dashboard">',lambda _:scope+'<div class="map-dashboard">',content,flags=re.S)
            content=content.replace('aria-labelledby="collabs-title"','aria-labelledby="thematic-page-title"')
        if page=='home':
            cards=''
            for target,(group,label,_) in list(PAGES.items())[1:]:
                if group in {'network','sustainability'}:continue
                cards+=f'<a class="home-page-card" href="{target}"><h2 data-i18n="{label}">{translations["en"][label]}</h2><p data-i18n="pageIntro_{group}">{translations["en"]["pageIntro_"+group]}</p><span aria-hidden="true">↗</span></a>'
            featured=f'<a class="home-page-card featured-network" href="network.html"><div><h2 data-i18n="networkPageTitle">{translations["en"]["networkPageTitle"]}</h2><p data-i18n="pageIntro_network">{translations["en"]["pageIntro_network"]}</p></div><span data-i18n="networkExplore">{translations["en"]["networkExplore"]}</span></a>'
            cards=featured+cards
            content+=f'<section class="section home-directory" aria-labelledby="directory-title"><div class="container"><h2 id="directory-title" data-i18n="pageDirectory">{translations["en"]["pageDirectory"]}</h2><div class="home-page-grid">{cards}</div></div></section>'
        else:
            targets=items if page!='education' else ['supervision','undergraduate','alumni-title']
            links=''.join(f'<a href="#{target}" data-i18n="{LABELS[target]}">{translations["en"][LABELS[target]]}</a>' for target in targets if target in LABELS)
            if page=='tools':
                links=''.join(f'<a href="#tool-{item["id"]}">{escape(item["name"])}</a>' for item in (tools or []) if item['public'])
            mast=f'<div class="page-heading"><div class="container"><h1 id="thematic-page-title" data-i18n="{title_key}">{translations["en"][title_key]}</h1><p data-i18n="pageIntro_{page}">{translations["en"]["pageIntro_"+page]}</p></div></div>'
            secondary=f'<nav class="section-navigation" aria-label="On this page" data-i18n-aria-label="ariaSectionNav"><div class="container">{links}</div></nav>'
            content=mast+('' if page in {'network','sustainability'} else secondary)+content
        output=re.sub(r'<nav\b[^>]*id="primary-nav".*?</nav>',lambda _:nav,html,flags=re.S)
        output=re.sub(r'<main\b[^>]*>.*?</main>',lambda _:'<main id="main" tabindex="-1">'+content+'</main>',output,flags=re.S)
        output=output.replace('<body>',f'<body data-site-page="{page}" data-page-title="{title_key}">')
        allowed={'data/profile.js','data/translations.js','app.js','page-navigation.js'}|SCRIPTS[page]
        output=re.sub(r'\s*<script src="([^"?]+)(?:\?[^"]*)?"[^>]*></script>',lambda m:m.group() if m.group(1) in allowed else '',output)
        def route(match):
            anchor=match.group(1);owner=owners.get(anchor)
            return f'href="{owner}#{anchor}"' if owner and owner!=filename else match.group()
        output=re.sub(r'href="#([\w-]+)"',route,output)
        # The brand always returns home; Back to top and Skip remain local.
        output=re.sub(r'(<a class="brand" href=")[^"]+(" )',r'\1index.html\2',output)
        canonical=site_url.rstrip('/')+'/'+('' if filename=='index.html' else filename)
        output=re.sub(r'(<link rel="canonical" href=")[^"]+',lambda m:m.group(1)+canonical,output)
        output=re.sub(r'(<meta property="og:url" content=")[^"]+',lambda m:m.group(1)+canonical,output)
        if page!='home':output=re.sub(r'<title>.*?</title>',lambda _:f'<title>{translations["en"][title_key]} | Edgar Amaral Silveira</title>',output)
        pages[filename]=output
    return pages
