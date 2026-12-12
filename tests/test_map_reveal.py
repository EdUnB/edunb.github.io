"""Geographic and identity sources for the local institution reveal."""
import json
import unittest
from pathlib import Path
from xml.etree import ElementTree as E
ROOT=Path(__file__).resolve().parents[1]
class MapRevealTests(unittest.TestCase):
    def test_all_brazil_states_have_distinct_official_codes(self):
        root=E.parse(ROOT/'site/assets/brazil-states.svg').getroot()
        paths=root.findall('.//{http://www.w3.org/2000/svg}path')
        self.assertEqual(len(paths),27)
        self.assertEqual(len({p.get('data-state') for p in paths}),27)
        self.assertEqual({p.get('data-state') for p in paths},{'11','12','13','14','15','16','17','21','22','23','24','25','26','27','28','29','31','32','33','35','41','42','43','50','51','52','53'})
    def test_map_logos_reference_public_existing_institutions_and_local_assets(self):
        records={r['id']:r for r in json.loads((ROOT/'content/collaborations.json').read_text(encoding='utf-8'))}
        logos=json.loads((ROOT/'content/map_institutions.json').read_text(encoding='utf-8'))['logos']
        for key,logo in logos.items():
            self.assertTrue(records[key]['public'])
            self.assertTrue((ROOT/'site'/logo).is_file())
            self.assertNotIn('..',logo)
    def test_reveal_is_only_loaded_on_network_page(self):
        from test_pipeline import load_module
        layout=load_module('map_reveal_layout',ROOT/'scripts/page_layout.py')
        for page,scripts in layout.SCRIPTS.items():
            self.assertEqual('map-reveal.js' in scripts,page=='network')

    def test_europe_view_only_groups_existing_approved_countries(self):
        settings=json.loads((ROOT/'content/map_institutions.json').read_text(encoding='utf-8'))
        records=json.loads((ROOT/'content/collaborations.json').read_text(encoding='utf-8'))
        public_countries={r['country'] for r in records if r['public']}
        self.assertEqual(set(settings['europe_countries']),{'FRA','PRT','FIN'})
        self.assertTrue(set(settings['europe_countries']).issubset(public_countries))

    def test_europe_uses_original_vector_artwork_without_sample_markers(self):
        root=E.parse(ROOT/'site/assets/europe-map.svg').getroot()
        ns={'s':'http://www.w3.org/2000/svg'}
        paths=root.findall('.//s:path',ns)
        self.assertEqual(len(paths),46)
        self.assertEqual({p.get('data-code') for p in paths if p.get('data-code')},{'FRA','PRT','FIN'})
        self.assertEqual(root.findall('.//s:circle',ns),[])
        self.assertEqual(len(root.find('.//s:g[@id="europe-markers"]',ns)),0)
        box=list(map(float,root.get('viewBox').split()))
        self.assertAlmostEqual(box[2]/box[3],6221676/4549336,places=4)
    def test_europe_layout_has_country_bounds_for_each_registered_country(self):
        settings=json.loads((ROOT/'content/map_institutions.json').read_text(encoding='utf-8'))
        self.assertEqual(set(settings['europe_country_layouts']),set(settings['europe_countries']))
        for item in settings['europe_country_layouts'].values():
            self.assertEqual(len(item['box']),4)
            self.assertEqual(len(item['geo']),4)
            self.assertGreater(item['box'][2],0)
            self.assertGreater(item['box'][3],0)
            self.assertLess(item['geo'][0],item['geo'][2])
            self.assertLess(item['geo'][1],item['geo'][3])

    def test_world_uses_slide54_geometry_with_original_proportions_and_no_sample_markers(self):
        root=E.parse(ROOT/'site/assets/world-map.svg').getroot()
        ns={'s':'http://www.w3.org/2000/svg'}
        paths=root.findall('.//s:path',ns)
        self.assertEqual(len(paths),278)
        codes={p.get('data-code') for p in paths if p.get('data-code')}
        records=json.loads((ROOT/'content/collaborations.json').read_text(encoding='utf-8'))
        self.assertEqual(codes,{r['country'] for r in records if r['public']})
        self.assertNotIn('ATA',codes)
        self.assertEqual(root.findall('.//s:circle',ns),[])
        self.assertEqual(len(root.find('.//s:g[@id="world-markers"]',ns)),0)
        box=list(map(float,root.get('viewBox').split()))
        self.assertAlmostEqual(box[2]/box[3],11836907/5528947,places=5)
        self.assertEqual(root.get('preserveAspectRatio'),'xMidYMid meet')

    def test_cired_cooperation_preserves_research_hosts_and_separate_montpellier_record(self):
        records={r['id']:r for r in json.loads((ROOT/'content/collaborations.json').read_text(encoding='utf-8'))}
        record=records['fr-cired-paris-saclay']
        self.assertEqual(record['city'],'Nogent-sur-Marne')
        self.assertEqual(record['scope'],'academic')
        self.assertEqual(record['status'],'documented')
        self.assertNotIn('institutional_owner',record)
        self.assertEqual({p['name'] for p in record['people']},{'Thierry Brunelle','Emma Jagu Schippers'})
        self.assertEqual(records['fr-cirad']['city'],'Montpellier')
    def test_associated_logos_are_local_and_cired_permission_remains_pending(self):
        settings=json.loads((ROOT/'content/map_institutions.json').read_text(encoding='utf-8'))
        key='fr-cired-paris-saclay'
        self.assertTrue((ROOT/'site'/settings['logos'][key]).is_file())
        associated=settings['associated_logos'][key]
        self.assertEqual(associated[0]['name'],'Université Paris-Saclay')
        self.assertTrue((ROOT/'site'/associated[0]['src']).is_file())
        self.assertEqual(settings['logo_sources'][key]['public_use_permission'],'pending')

    def test_every_brazil_and_europe_institution_has_a_local_logo(self):
        settings=json.loads((ROOT/'content/map_institutions.json').read_text(encoding='utf-8'))
        records=json.loads((ROOT/'content/collaborations.json').read_text(encoding='utf-8'))
        target=[r for r in records if r['public'] and r['country'] in {'BRA',*settings['europe_countries']} and r.get('territory')!='REU']
        self.assertEqual(len(target),34)
        from test_pipeline import load_module
        builder=load_module('logo_validation',ROOT/'scripts/build.py')
        for r in target:
            with self.subTest(institution=r['institution']):
                self.assertIn(r['id'],settings['logos'])
                builder.validate_map_logo(settings['logos'][r['id']])
        self.assertNotEqual(settings['logos']['fr-cirad-coauthors'],settings['logos']['fr-montpellier-biowooeb'])
        self.assertNotIn('fr-cirad-coauthors',settings['associated_logos'])
        self.assertNotIn('fr-montpellier-biowooeb',settings['associated_logos'])

    def test_vector_logo_validator_rejects_active_or_external_content(self):
        import tempfile
        from unittest.mock import patch
        from test_pipeline import load_module
        builder=load_module('safe_logo_validation',ROOT/'scripts/build.py')
        examples=[
            '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
            '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>',
            '<svg xmlns="http://www.w3.org/2000/svg"><image href="https://example.org/logo.png"/></svg>',
            '<!DOCTYPE svg [<!ENTITY x SYSTEM "file:///private">]><svg xmlns="http://www.w3.org/2000/svg"/>',
            '<svg xmlns="http://www.w3.org/2000/svg"><style>@import "https://example.org/style.css";</style></svg>'
        ]
        with tempfile.TemporaryDirectory() as folder,patch.object(builder,'SITE',Path(folder)):
            path=Path(folder)/'assets/institutions/test.svg';path.parent.mkdir(parents=True)
            for text in examples:
                path.write_text(text,encoding='utf-8')
                with self.subTest(text=text),self.assertRaises(ValueError):builder.validate_map_logo('assets/institutions/test.svg')
