"""Derive thematic evidence from approved, completed supervision titles only."""
import re
import unicodedata


def normalize(value):
    return ''.join(c for c in unicodedata.normalize('NFKD', value.casefold())
                   if not unicodedata.combining(c))


def prepare(catalog, vocabulary):
    topics = vocabulary['topics']
    ids = set()
    for topic in topics:
        if topic['id'] in ids or not re.fullmatch(r'[a-z-]+', topic['id']):
            raise ValueError('Invalid or duplicate network topic')
        ids.add(topic['id'])
        if set(topic['labels']) != {'en', 'pt', 'fr', 'zh'} or not all(topic['labels'].values()):
            raise ValueError('Network topic requires four labels')
        if not topic['terms'] or not all(isinstance(t, str) and t.strip() for t in topic['terms']):
            raise ValueError('Network topic requires explicit title terms')
    nodes = []
    for item in catalog['items']:
        ongoing = item.get('status') == 'ongoing' and item.get('level') == 'phd'
        if item.get('approved') is not True or (item.get('status') != 'completed' and not ongoing):
            continue
        summaries = item.get('topic', {})
        if ongoing and (set(summaries) != {'en', 'pt', 'fr', 'zh'} or not all(summaries.values())):
            raise ValueError('Ongoing PhD requires four approved thematic summaries')
        title = normalize(summaries['pt'] + ' ' + summaries['en'] if ongoing else item['title'])
        evidence = {}
        for topic in topics:
            matches = [term for term in topic['terms']
                       if re.search(r'(?<!\w)' + re.escape(normalize(term)) + r'(?!\w)', title)]
            if matches:
                evidence[topic['id']] = matches
        nodes.append({'id': item['id'], 'topics': list(evidence), 'evidence': evidence})
    return {'groups': vocabulary.get('groups', []), 'topics': {t['id']: t['labels'] for t in topics}, 'nodes': nodes}
