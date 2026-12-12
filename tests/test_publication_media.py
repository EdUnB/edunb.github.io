"""Journal covers remain separate from bibliography and event claims."""
import json
import tempfile
import unittest
from copy import deepcopy
from pathlib import Path
from unittest.mock import patch
from test_pipeline import load_module
ROOT=Path(__file__).resolve().parents[1]

class PublicationMediaTests(unittest.TestCase):
    def setUp(self):
        self.builder=load_module('publication_media_build',ROOT/'scripts/build.py')
        self.media=self.builder.load('publication_media.json')
        self.pubs=self.builder.load('publications.json')
        self.awards=self.builder.load('awards.json')

    def test_verified_journal_coverage_and_honest_fallbacks(self):
        self.builder.validate_publication_media(self.media,self.pubs,self.awards)
        self.assertTrue({p['journal'] for p in self.pubs['items']}.issubset(self.media['journals']))
        self.assertEqual(sum('image' in self.media['journals'][j] for j in {p['journal'] for p in self.pubs['items']}),26)
        self.assertEqual(self.media['journals']['MOJ Civil Engineering']['status'],'pending')
        self.assertNotIn('image',self.media['journals']['MOJ Civil Engineering'])
        self.assertEqual(self.media['journals']['MATERIALS RESEARCH']['kind'],'identity')
        self.assertNotEqual(self.media['journals']['FUEL']['image'],self.media['journals']['ENERGY']['image'])
        self.assertEqual(set(self.media['events']),{a['id'] for a in self.awards['items'] if a['approved']})

    def test_no_unknown_events_or_external_image_paths(self):
        invalid=deepcopy(self.media);invalid['events']['invented-2027']=invalid['events'].pop('eubce-2026')
        with self.assertRaises(ValueError):self.builder.validate_publication_media(invalid,self.pubs,self.awards)
        for path in ['https://example.org/cover.jpg','assets/journals/../../private.png','assets/journals/code.svg']:
            invalid=deepcopy(self.media);invalid['journals']['FUEL']['image']=path
            with self.subTest(path=path),self.assertRaises(ValueError):self.builder.validate_publication_media(invalid,self.pubs,self.awards)

    def test_html_masquerading_as_cover_is_rejected(self):
        with tempfile.TemporaryDirectory() as folder,patch.object(self.builder,'SITE',Path(folder)):
            p=Path(folder)/'assets/journals/fake.jpg';p.parent.mkdir(parents=True);p.write_text('<html>Access denied</html>',encoding='utf-8')
            media={'journals':{'FUEL':{'status':'preview','kind':'cover','image':'assets/journals/fake.jpg','source':'https://example.org/'}},'events':{}}
            with self.assertRaisesRegex(ValueError,'raster'):self.builder.validate_publication_media(media,self.pubs,self.awards)

    def test_representative_image_labels_exist_in_four_languages(self):
        labels=self.builder.load('translations.json')
        for lang in ('en','pt','fr','zh'):
            for key in ('pubJournalCover','pubJournalIdentity','pubVisualNote','awEventIdentity'):self.assertTrue(labels[lang][key])

    def test_editorial_media_covers_reviewed_catalog_without_role_changes(self):
        editorial=self.builder.load('editorial.json')['items']
        normalized={name.casefold():entry for name,entry in self.media['journals'].items()}
        self.assertEqual(sum(i['category']=='reviewing' for i in editorial),23)
        self.assertEqual(sum(i['category']=='appointment' for i in editorial),3)
        for item in editorial:
            self.assertIn('image',normalized[item['journal'].casefold()])
        self.assertEqual(sum(i['journal']=='Algorithms' for i in editorial),1)
        self.assertEqual(next(i['role'] for i in editorial if i['id']=='bioenergy-research'),'associate-editor')
        self.assertEqual(next(i['role'] for i in editorial if i['id']=='frontiers-energy'),'review-editor')
        self.assertEqual(self.media['journals']['Frontiers in Energy Research']['kind'],'identity')
        self.assertEqual(self.media['journals']['Frontiers in Energy Research']['identity_scope'],'publisher')
        for lang in ('en','pt','fr','zh'):
            self.assertTrue(self.builder.load('translations.json')[lang]['edPublisherIdentity'])
