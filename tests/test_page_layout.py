import hashlib
import json
import re
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from test_pipeline import ROOT,load_module

class PageLayoutTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder=load_module('multipage_builder',ROOT/'scripts/build.py')
        cls.temp=tempfile.TemporaryDirectory()
        cls.out=Path(cls.temp.name)/'dist'
        with patch.object(cls.builder,'DIST',cls.out):cls.builder.build()
    @classmethod
    def tearDownClass(cls):cls.temp.cleanup()
    def test_seven_pages_have_distinct_content_and_active_navigation(self):
        logo_version=hashlib.sha256((self.out/'assets/eas.svg').read_bytes()).hexdigest()[:12]
        ownership={'index.html':['home'],'profile.html':['about','network','awards','editorial','contact'],
                   'research.html':['research','projects','publications'],'network.html':['collaborations'],
                   'supervision.html':['supervision'],'tools.html':['tools'],'sustainability.html':['sustainable-development']}
        all_sections={section for sections in ownership.values() for section in sections}
        for name,sections in ownership.items():
            html=(self.out/name).read_text('utf-8')
            nav=re.search(r'<nav[^>]*id="primary-nav".*?</nav>',html,re.S).group()
            self.assertEqual(len(re.findall(r'<a\b',nav)),7)
            self.assertIn('href="'+name+'"',nav)
            self.assertEqual(nav.count('aria-current="page"'),1)
            for section in all_sections:self.assertEqual('id="'+section+'"' in html,section in sections,(name,section))
            self.assertIn('data-short-cv',html)
            self.assertIn(f'src="assets/eas.svg?v={logo_version}"',html,name)
            self.assertIn(f'rel="icon" href="assets/eas.svg?v={logo_version}"',html,name)
    def test_component_scripts_are_scoped_to_their_pages(self):
        owners={'research-network.js':'index.html','sdg-cake.js':'sustainability.html','data/sdgs.js':'sustainability.html','supervisions.js':'supervision.html','tools.js':'tools.html','editorial.js':'profile.html'}
        for name in self.builder.PAGES.PAGES:
            html=(self.out/name).read_text('utf-8')
            scripts=re.findall(r'<script src="([^?]+)',html)
            for script,owner in owners.items():self.assertEqual(script in scripts,name==owner)
            self.assertEqual('site-data.js' in scripts,name in {'research.html','network.html'})
            self.assertEqual('data/collaborations.js' in scripts,name=='network.html')
    def test_internal_links_and_canonicals(self):
        for name in self.builder.PAGES.PAGES:
            html=(self.out/name).read_text('utf-8')
            for href in re.findall(r'href="([^"]+)"',html):
                if href.startswith(('http','mailto:','#')):continue
                path,_,anchor=href.partition('#');path=path.split('?')[0]
                self.assertTrue((self.out/path).is_file(),(name,href))
                if anchor:self.assertIn('id="'+anchor+'"',(self.out/path).read_text('utf-8'),(name,href))
            canonical=re.search(r'<link rel="canonical" href="([^"]+)"',html).group(1)
            self.assertTrue(canonical.endswith('/' if name=='index.html' else '/'+name))
        self.assertEqual((self.out/'sitemap.xml').read_text('utf-8').count('<loc>'),7)
    def test_network_is_prominent_and_maps_are_not_duplicated(self):
        home=(self.out/'index.html').read_text('utf-8')
        network=(self.out/'network.html').read_text('utf-8')
        self.assertIn('class="home-page-card featured-network" href="network.html"',home)
        self.assertIn('id="map-world"',network)
        self.assertIn('id="map-brazil"',network)
        self.assertIn('id="map-france"',network)
        self.assertNotIn('id="publication-list"',network)
        self.assertNotIn('id="map-world"',(self.out/'research.html').read_text('utf-8'))
        self.assertNotIn('data/publications.js',network)
    def test_translation_parity_for_page_labels(self):
        data=json.loads((ROOT/'content/translations.json').read_text('utf-8'))
        for lang in ('en','pt','fr','zh'):
            for key in ('navHome','navProfile','navEducation','ariaSectionNav','cvHeader','pageIntro_profile','pageIntro_research','pageIntro_education','pageIntro_tools','navNetworkPage','pageIntro_network','networkPageTitle','networkExplore','navSDGs','pageIntro_sustainability'):
                self.assertTrue(data[lang][key])
