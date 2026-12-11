import copy,json,unittest,tempfile
from pathlib import Path
from unittest.mock import patch
from test_pipeline import ROOT,load_module
class ToolTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):cls.builder=load_module('tools_builder',ROOT/'scripts/build.py')
 def setUp(self):self.data=json.loads((ROOT/'content/tools.json').read_text('utf-8'))
 def test_documented_tools_without_inferred_credits(self):
  self.builder.validate_tools(self.data)
  tools={t['id']:t for t in self.data['items']}
  self.assertEqual(tools['biopot-gas']['access_url'],'https://biopot-gas.onrender.com/')
  self.assertEqual(tools['feedclass']['access_url'],'https://feedclass.onrender.com/')
  self.assertEqual(tools['feedclass']['status'],'experimental')
  self.assertEqual(tools['prunelca']['access_url'],'https://prunelca.onrender.com/')
  self.assertEqual(len(tools),4)
  self.assertEqual(tools['exergotor']['access_url'],'https://exergotor.onrender.com/')
  self.assertEqual([a['name'] for a in tools['exergotor']['authors']],['Edgar Amaral Silveira','Pedro Paulo de Oliveira Rodrigues','Giulia Cruz Lamas'])
  self.assertIn('ecoinvent',tools['prunelca']['limitations']['pt'])
  for tool in tools.values():
   self.assertEqual(len(tool['authors']),3 if tool['id']=='exergotor' else 2);self.assertEqual(len(tool['institutions']),3);self.assertEqual(tool['publications'],[])
   self.assertEqual(tool['authors'][0]['name'],'Edgar Amaral Silveira')
 def test_reject_unsafe_destinations_and_logo_traversal(self):
  for field,value in [('access_url','javascript:alert(1)'),('access_url','https://user:secret@example.org'),('logo','assets/tools/../../README.md')]:
   d=copy.deepcopy(self.data);d['items'][0][field]=value
   with self.assertRaises(ValueError):self.builder.validate_tools(d)
 def test_require_localizations_and_confirmed_publication_links(self):
  self.data['items'][0]['summary'].pop('zh')
  with self.assertRaises(ValueError):self.builder.validate_tools(self.data)
  self.setUp();self.data['items'][0]['publications']=[{'title':'Synthetic','url':'https://example.org','verified':False}]
  with self.assertRaises(ValueError):self.builder.validate_tools(self.data)
 def test_private_tools_do_not_enter_generated_bundle(self):
  self.data['items'][0]['public']=False;self.data['items'][0]['name']='PRIVATE-TOOL-SENTINEL'
  original=self.builder.load
  with tempfile.TemporaryDirectory() as temp:
   with patch.object(self.builder,'DIST',Path(temp)/'dist'),patch.object(self.builder,'load',side_effect=lambda name:self.data if name=='tools.json' else original(name)):
    self.builder.build();text=(self.builder.DIST/'data/tools.js').read_text('utf-8')
   self.assertNotIn('PRIVATE-TOOL-SENTINEL',text);self.assertIn('FeedClass',text)
