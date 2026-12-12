"""Approved dates, chronological semantics and static progressive enhancement."""
import unittest
from copy import deepcopy
from pathlib import Path
from test_pipeline import load_module
ROOT=Path(__file__).resolve().parents[1]

class CareerTimelineTests(unittest.TestCase):
    def setUp(self):
        self.builder=load_module('career_build',ROOT/'scripts/build.py')
        self.module=self.builder.CAREER
        self.catalog=self.builder.load('career.json')

    def test_owner_confirmed_dates_and_four_languages(self):
        self.module.validate(self.catalog,ROOT/'site')
        self.assertEqual([(i['start'],i['end']) for i in self.catalog['items']],[(2007,2012),(2013,2015),(2015,2018),(2019,None)])
        for i in self.catalog['items']:
            for field in ('title','label','description'):self.assertEqual(set(i[field]),{'en','pt','fr','zh'})
        self.assertNotIn('PQ',self.catalog['items'][-1]['title']['pt'])

    def test_invalid_dates_and_unverified_logos_are_rejected(self):
        for changes in ({'end':2006},{'start':2014,'end':2015},{'institutions':[{'name':'Unknown','logo':'https://example.org/logo.png'}]}):
            c=deepcopy(self.catalog)
            index=0 if 'end' in changes and 'start' not in changes else 1
            c['items'][index].update(changes)
            if 'start' in changes:c['items'][index]['start']=2006
            with self.subTest(changes=changes),self.assertRaises(ValueError):self.module.validate(c,ROOT/'site')

    def test_static_fallback_has_all_milestones_and_real_identity_assets(self):
        markup=self.module.render(self.catalog,self.builder.load('translations.json'))
        self.assertIn('<ol class="career-stages">',markup)
        self.assertEqual(markup.count('class="career-stage"'),4)
        self.assertIn('2007–2012',markup)
        self.assertIn('2019–present',markup)
        for logo in ('feup.jpg','petrobras-transparent.png','lorraine.png','lermab.png','logo-pcmec.png','logo-lea.png'):self.assertIn(logo,markup)
        self.assertIn('aria-hidden="true"',markup)
        self.assertNotIn('career-walker',markup)
        self.assertIn('M14 0 H986',markup)

    def test_only_profile_loads_career_behavior(self):
        layout=load_module('career_layout',ROOT/'scripts/page_layout.py')
        for page,scripts in layout.SCRIPTS.items():self.assertEqual('career-timeline.js' in scripts,page=='profile')
