import importlib.util
import unittest
from pathlib import Path
import numpy as np
spec=importlib.util.spec_from_file_location("materials",Path(__file__).with_name("build-nordschleife-shoulder-materials.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class TestMaterials(unittest.TestCase):
    def test_classification(self):
        road=np.full((10,5,3),[90,91,92],dtype=np.uint8)
        self.assertEqual(m.classify(np.full((10,3,3),[95,94,93],dtype=np.uint8),road),1)
        self.assertEqual(m.classify(np.full((10,3,3),[65,98,45],dtype=np.uint8),road),2)
        self.assertEqual(m.classify(np.full((10,3,3),[190,185,173],dtype=np.uint8),road),0)
        self.assertEqual(m.classify(np.full((10,3,3),[10,12,10],dtype=np.uint8),road),0)
    def test_mixed_patch_stays_unknown(self):
        road=np.full((10,5,3),[90,91,92],dtype=np.uint8)
        mixed=np.full((10,4,3),[90,91,92],dtype=np.uint8)
        mixed[:,2:]=[65,98,45]
        self.assertEqual(m.classify(mixed,road),0)
if __name__=="__main__":unittest.main()
