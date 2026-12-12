"""Reviewed project roles, disclosure boundaries and public catalog separation."""
from copy import deepcopy
import json
import unittest
from test_pipeline import ROOT,load_module

class ProjectTests(unittest.TestCase):
    def setUp(self):
        self.build=load_module('projects_build',ROOT/'scripts/build.py')
        self.catalog=self.build.load('projects.json')
        self.projects=[p for p in self.catalog if p['public']]

    def test_reviewed_records_and_precise_coordination_roles(self):
        self.build.validate_projects(self.catalog)
        self.assertEqual(len(self.projects),13)
        byid={p['id']:p for p in self.projects}
        self.assertEqual(byid['brafitec-energy-transition']['role'],'regional-coordinator')
        self.assertEqual(byid['prh-57']['role'],'committee-member')
        self.assertEqual(byid['reunion-pallets-biochar']['role'],'brazilian-coordinator')
        self.assertEqual(byid['saf-prospective-lca']['role'],'coordinator')
        self.assertEqual(byid['amazon-biomass']['role'],'participant')
        self.assertEqual([p['id'] for p in sorted(self.projects,key=lambda p:p['display_order'])[:4]],['biohydrogen-ammonia','brafitec-energy-transition','saf-prospective-lca','amazon-biomass'])
        self.assertEqual(sum(p['featured'] for p in self.projects),2)

    def test_inct_source_natures_and_old_themes_are_preserved(self):
        inct=[p for p in self.projects if p['id']=='inct-inovaligno']
        self.assertEqual(len(inct),1)
        self.assertEqual(inct[0]['source_natures'],['research','extension'])
        self.assertEqual({p['id'] for p in self.catalog if not p['public']},{'research-01','research-02','research-03','research-04'})
        self.assertTrue(all(p['kind']=='project' for p in self.projects))
        self.assertTrue(all(not p['outcomes'] and 'photo' not in p for p in self.projects))
        self.assertEqual({p['id'] for p in self.projects if p['links']},{'inct-inovaligno','prh-57','brafitec-energy-transition'})

    def test_unreviewed_private_and_unsafe_fields_are_rejected(self):
        for change in [{'approved':False},{'group':'company-partner'},{'role':'global-coordinator'},{'budget':400000},{'manuscript':'private'}, {'links':[{'kind':'website','url':'http://example.org'}]}, {'links':[{'kind':'instagram','url':'https://example.org'}]}, {'start':2027,'end':2026}, {'status':'completed','end':None}, {'photo':{'src':'https://example.org/photo.jpg','alt':{'en':'Photo','pt':'Foto','fr':'Photo','zh':'照片'}}}]:
            record=deepcopy(self.projects[0]);record.update(change)
            with self.subTest(change=change),self.assertRaises(ValueError):self.build.validate_projects([record])

    def test_project_language_keys_are_complete(self):
        translations=self.build.load('translations.json')
        keys=['projectScientific','projectApplied','projectFormation','projectRegionalCoordinator','projectBrazilianCoordinator','projectCommittee','projectShowAll','projectEmpty']
        for lang in ('en','pt','fr','zh'):
            for key in keys:self.assertTrue(translations[lang][key])

    def test_declared_funding_and_editorial_role_correction(self):
        funders=self.build.load('project_funders.json')
        self.build.validate_project_funders(funders,self.catalog)
        matrix={p['id']:[(f['id'],f['nature']) for f in p['funding']] for p in self.projects if p['funding']}
        self.assertEqual(matrix,{
            'biohydrogen-ammonia':[('fapdf','financial-support')],
            'brafitec-energy-transition':[('capes','programme-support')],
            'amazon-biomass':[('cnpq','financial-support')],
            'prh-57':[('anp','scholarships')],
            'inct-inovaligno':[('cnpq','financial-support')],
            'reactive-nitrogen':[('fapdf','financial-support')],
        })
        self.assertFalse(next(p for p in self.projects if p['id']=='saf-prospective-lca')['funding'])
        self.assertEqual(sum(p['role'] in ('coordinator','regional-coordinator','brazilian-coordinator') for p in self.projects),6)
        for change in [{'funding':[{'id':'fapdf','nature':'invented'}]},{'funding':[{'id':'fapdf','nature':'financial-support'}]*2}]:
            record=deepcopy(self.projects[0]);record.update(change)
            with self.assertRaises(ValueError):self.build.validate_projects([record])
        record=deepcopy(self.projects[0]);record['funding']=[{'id':'unknown','nature':'financial-support'}]
        with self.assertRaises(ValueError):self.build.validate_project_funders(funders,[record])

    def test_funder_logos_require_local_png_alpha(self):
        funders=self.build.load('project_funders.json')
        invalid=deepcopy(funders);invalid['items']['cnpq']['logo']='https://example.org/track.png'
        with self.assertRaises(ValueError):self.build.validate_project_funders(invalid,self.catalog)
        for item in funders['items'].values():
            for key in ('logo','dark_logo'):
                if key in item:self.assertIn((ROOT/'site'/item[key]).read_bytes()[25],(4,6))
        for lang in ('en','pt','fr','zh'):
            for key in ('projectFunders','projectFundingGrant','projectFundingScholarships','projectFundingProgramme'):
                self.assertTrue(self.build.load('translations.json')[lang][key])

    def test_official_project_websites_match_owner_supplied_urls(self):
        byid={p['id']:p for p in self.projects}
        expected={
            'inct-inovaligno':'https://inctinovaligno.org/',
            'prh-57':'https://prh57.unb.br/',
            'brafitec-energy-transition':'https://www.gov.br/capes/pt-br/acesso-a-informacao/acoes-e-programas/bolsas/bolsas-e-auxilios-internacionais/encontre-aqui/paises/franca/programa-capes-brafitec',
        }
        for id,url in expected.items():self.assertEqual(byid[id]['links'],[{'kind':'website','url':url}])

    def test_inovaligno_official_identity_is_distinct_from_funding(self):
        record=next(p for p in self.projects if p['id']=='inct-inovaligno')
        self.assertEqual(record['logo']['src'],'assets/projects/inovaligno.png')
        self.assertEqual(record['logo']['source'],'https://inctinovaligno.org/wp-content/uploads/2026/11/INOVALIGNO-logo-header.png')
        self.assertEqual(record['funding'],[{'id':'cnpq','nature':'financial-support'}])
        self.assertEqual(set(record['logo']['alt']),{'en','pt','fr','zh'})
        self.build.validate_projects([record])
        invalid=deepcopy(record);invalid['logo']['src']='https://example.org/track.png'
        with self.assertRaises(ValueError):self.build.validate_projects([invalid])
        invalid=deepcopy(record);invalid['logo']['source']='javascript:alert(1)'
        with self.assertRaises(ValueError):self.build.validate_projects([invalid])
