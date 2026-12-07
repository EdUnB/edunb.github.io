import copy,json,unittest
from test_pipeline import ROOT,load_module
class AwardTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):cls.build=load_module('award_build',ROOT/'scripts/build.py')
 def setUp(self):self.data=json.loads((ROOT/'content/awards.json').read_text('utf-8'))
 def test_confirmed_attribution_and_count(self):
  self.build.validate_awards(self.data)
  rows={a['id']:a for a in self.data['items']}
  self.assertEqual(len(rows),8)
  self.assertEqual(rows['prix-alumni-2026']['category'],'individual')
  self.assertIsNone(rows['prix-alumni-2026']['student'])
  self.assertEqual(rows['cost-2017']['student'],'Bo-Jhih Lin')
  self.assertEqual(rows['cost-2017']['category'],'coauthor-phd')
  self.assertEqual(rows['abcm-2024']['student'],'Pedro Paulo de Oliveira Rodrigues')
  self.assertEqual(rows['bbc-2025']['student'],'Alisson Lara de Carvalho')
  self.assertEqual(rows['abcm-diversity-2025']['student'],'Mayara Gabi Moreira')
  self.assertEqual(rows['abcm-springer-2025']['student'],'Mayara Gabi Moreira')
  self.assertEqual(rows['sfb-10']['student'],'Giulia Cruz Lamas')
  self.assertEqual(rows['eubce-2026']['student'],'Giulia Cruz Lamas')
 def test_reject_unapproved_or_misattributed_individual(self):
  for key,value in [('approved',False),('category','individual')]:
   data=copy.deepcopy(self.data);data['items'][0][key]=value
   with self.assertRaises(ValueError):self.build.validate_awards(data)
 def test_reject_missing_translation_and_unexpected_private_fields(self):
  self.data['items'][0]['title'].pop('zh')
  with self.assertRaises(ValueError):self.build.validate_awards(self.data)
  self.setUp();self.data['items'][0]['private_note']='not for publication'
  with self.assertRaises(ValueError):self.build.validate_awards(self.data)
