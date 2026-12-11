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
        expected=[r['id'] for r in catalog['items'] if r['approved'] and r['status']=='completed']
        self.assertEqual([n['id'] for n in nodes],expected)
        self.assertEqual(len(expected),43)
        self.assertEqual(catalog,before)
        for node in nodes:
            for topic in node['topics']:
                self.assertTrue(node['evidence'][topic])

    def test_invalid_vocabulary_fails_build_instead_of_silent_labels(self):
        self.vocabulary['topics'][0]['labels'].pop('fr')
        with self.assertRaises(ValueError):network.prepare({'items':[]},self.vocabulary)
