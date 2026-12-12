"""SDG grouping, local assets and progressive-enhancement boundaries."""
from copy import deepcopy
import hashlib
import unittest
from test_pipeline import ROOT,load_module

class SDGTests(unittest.TestCase):
    def setUp(self):
        self.builder=load_module('sdg_build',ROOT/'scripts/build.py')
        self.catalog=self.builder.load('sdgs.json')

    def test_complete_conceptual_grouping(self):
        self.builder.SDG.validate(self.catalog,ROOT/'site')
        expected={'biosphere':[6,13,14,15],'society':[1,2,3,4,5,7,11,16],'economy':[8,9,10,12],'partnership':[17]}
        for layer,ids in expected.items():self.assertEqual([g['id'] for g in self.catalog['goals'] if g['layer']==layer],ids)

    def test_bad_layer_missing_language_and_personal_associations_fail(self):
        for field,value in [('id',2),('layer','economy'),('url','https://example.org'),('projects',['invented'])]:
            invalid=deepcopy(self.catalog);invalid['goals'][0][field]=value
            with self.subTest(field=field),self.assertRaises(ValueError):self.builder.SDG.validate(invalid,ROOT/'site')
        invalid=deepcopy(self.catalog);del invalid['goals'][0]['name']['zh']
        with self.assertRaises(ValueError):self.builder.SDG.validate(invalid,ROOT/'site')

    def test_all_four_localized_icon_sets_are_distinct_and_local(self):
        for lang in ('en','pt','fr','zh'):
            hashes={hashlib.sha256((ROOT/'site'/g['icons'][lang]).read_bytes()).hexdigest() for g in self.catalog['goals']}
            self.assertEqual(len(hashes),17)
        invalid=deepcopy(self.catalog);invalid['goals'][0]['icons']['en']='https://example.org/tracker.png'
        with self.assertRaises(ValueError):self.builder.SDG.validate(invalid,ROOT/'site')

    def test_static_model_is_complete_without_javascript_or_deck_assets(self):
        html=self.builder.SDG.render(self.catalog,self.builder.load('translations.json'))
        self.assertEqual(html.count('data-sdg-goal='),17)
        self.assertEqual(html.count('data-sdg-tier='),3)
        self.assertIn('href="https://sdgs.un.org/goals/goal17"',html)
        self.assertIn('aria-live="polite"',html)
        self.assertIn('id="sdg-pause"',html)
        self.assertNotIn('pptx',html)
        self.assertNotIn('<iframe',html)
        for lang in ('en','pt','fr','zh'):
            for key in ('sdgBiosphere','sdgSociety','sdgEconomy','sdgPause','sdgReplay','sdgNotice'):
                self.assertTrue(self.builder.load('translations.json')[lang][key])

    def test_green_surfaces_have_inner_walls_and_five_percent_more_depth(self):
        model=self.builder.SDG
        self.assertAlmostEqual(model.DISC_THICKNESS,18*1.05)
        before=deepcopy(self.catalog)
        for layer,geometry in model.GEOMETRY.items():
            goals=[g for g in self.catalog['goals'] if g['layer']==layer]
            ring=model.ring(goals,geometry)
            self.assertEqual(ring.count('class="sdg-inner-wall"'),len(goals)//2)
            for color in model.DISPLAY_PALETTES[layer]:self.assertIn('fill="'+color+'"',ring)
            self.assertNotIn('fill="'+goals[0]['color']+'"',ring)
        self.assertEqual(self.catalog,before)

    def test_full_name_index_is_localized_and_available_without_scripts(self):
        translations=self.builder.load('translations.json')
        html=self.builder.SDG.render(self.catalog,translations)
        self.assertEqual(html.count('data-sdg-select='),17)
        for goal in self.catalog['goals']:self.assertIn(goal['name']['en'].replace('&','&amp;'),html)
        for lang in ('en','pt','fr','zh'):self.assertTrue(translations[lang]['sdgGoalIndex'])

    def test_only_confirmed_goals_are_highlighted_in_static_markup(self):
        highlights=self.builder.load('sdg_highlights.json')
        self.assertEqual(self.builder.SDG.validate_highlights(highlights),[4,5,6,7,9,11,12,13,17])
        html=self.builder.SDG.render(self.catalog,self.builder.load('translations.json'),highlights)
        import re
        self.assertEqual([int(n) for n in re.findall(r'class="sdg-goal is-approved" data-sdg-goal="(\d+)"',html)],[4,5,6,7,9,11,12,13,17])
        for invalid in ({'approved_goals':[7,7]},{'approved_goals':[18]},{'approved_goals':[True]}):
            with self.assertRaises(ValueError):self.builder.SDG.validate_highlights(invalid)

    def test_contributions_are_limited_to_confirmed_goals_and_four_languages(self):
        data=self.builder.load('sdg_contributions.json');approved=self.builder.load('sdg_highlights.json')
        self.builder.SDG.validate_contributions(data,approved)
        self.assertEqual([r['id'] for r in data['items'] if 'contribution' in r],approved['approved_goals'])
        bad=deepcopy(data);bad['items'][0]['contribution']=bad['items'][3]['contribution']
        with self.assertRaises(ValueError):self.builder.SDG.validate_contributions(bad,approved)
        bad=deepcopy(data);del bad['items'][5]['description']['zh']
        with self.assertRaises(ValueError):self.builder.SDG.validate_contributions(bad,approved)
        html=self.builder.SDG.render(self.catalog,self.builder.load('translations.json'),approved,data)
        self.assertNotIn('data-sdg-filter',html)
        self.assertNotIn('id="sdg-help"',html)
        self.assertIn(data['items'][5]['contribution']['en'],html)
