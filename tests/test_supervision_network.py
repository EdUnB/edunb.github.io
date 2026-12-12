"""Evidence and privacy boundaries for the completed-supervision graph."""
import copy
import json
import unittest
from test_pipeline import load_module, ROOT

network = load_module('network_test', ROOT/'scripts'/'supervision_network.py')


class NetworkTests(unittest.TestCase):
    def setUp(self):
        self.vocabulary = json.loads((ROOT/'content'/'supervision_network.json').read_text('utf-8'))

    def test_only_approved_completed_records_and_no_private_fields(self):
        base = {'id':'one','approved':True,'status':'completed','title':'Torrefação de biomassa','secret':'never-copy'}
        data = network.prepare({'items':[base,dict(base,id='two',approved=False),dict(base,id='three',status='ongoing')]}, self.vocabulary)
        self.assertEqual([n['id'] for n in data['nodes']], ['one'])
        self.assertEqual(set(data['nodes'][0]), {'id','topics','evidence'})
        self.assertNotIn('never-copy',json.dumps(data))

    def test_title_evidence_is_accent_insensitive_and_word_bounded(self):
        records = [{'id':'a','approved':True,'status':'completed','title':'Avaliação de ciclo de vida e TORREFAÇÃO'},
                   {'id':'b','approved':True,'status':'completed','title':'Carbonara and simulationary', 'topic':{'en':'Hydrogen'}}]
        nodes=network.prepare({'items':records},self.vocabulary)['nodes']
        self.assertEqual(set(nodes[0]['topics']),{'lca','torrefaction'})
        self.assertEqual(nodes[1]['topics'],[])

    def test_distinct_works_preserved_and_live_catalog_unchanged(self):
        catalog=json.loads((ROOT/'content'/'supervisions.json').read_text('utf-8'))
        before=copy.deepcopy(catalog)
        nodes=network.prepare(catalog,self.vocabulary)['nodes']
        expected=[r['id'] for r in catalog['items'] if r['approved'] and (r['status']=='completed' or (r['status']=='ongoing' and r['level']=='phd'))]
        self.assertEqual([n['id'] for n in nodes],expected)
        self.assertEqual(len(expected),52)
        self.assertEqual(catalog,before)
        for node in nodes:
            for topic in node['topics']:
                self.assertTrue(node['evidence'][topic])

    def test_invalid_vocabulary_fails_build_instead_of_silent_labels(self):
        self.vocabulary['topics'][0]['labels'].pop('fr')
        with self.assertRaises(ValueError):network.prepare({'items':[]},self.vocabulary)

    def test_ongoing_phd_uses_only_approved_summary(self):
        base={'id':'phd','approved':True,'level':'phd','status':'ongoing','title':'SECRET hydrogen','topic':{k:'Sustainable aviation fuel production' for k in ['en','pt','fr','zh']}}
        nodes=network.prepare({'items':[base,dict(base,id='no',approved=False),dict(base,id='masters',level='masters')]},self.vocabulary)['nodes']
        self.assertEqual(len(nodes),1)
        self.assertIn('aviation-fuels',nodes[0]['topics'])
        self.assertNotIn('hydrogen',nodes[0]['topics'])
        self.assertNotIn('SECRET',json.dumps(nodes))
        with self.assertRaises(ValueError):
            network.prepare({'items':[dict(base,topic={'en':'Hydrogen'})]},self.vocabulary)

    def test_topic_groups_cover_each_topic_once_and_preserve_locales(self):
        groups=self.vocabulary['groups']
        topics=[t for g in groups for t in g['topics']]
        self.assertEqual(len(topics),len(set(topics)))
        self.assertEqual(set(topics),{t['id'] for t in self.vocabulary['topics']})
        for group in groups:self.assertEqual(set(group['labels']),{'en','pt','fr','zh'})
