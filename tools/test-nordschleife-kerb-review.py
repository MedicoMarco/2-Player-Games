import importlib.util
import unittest
from pathlib import Path
import numpy as np
spec=importlib.util.spec_from_file_location("review",Path(__file__).with_name("review-nordschleife-kerbs.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)

class KerbReviewTest(unittest.TestCase):
    def test_shifted_stripes(self):
        image=np.full((150,120,3),90,dtype=np.uint8)
        for i in range(150):
            image[i,84:88]=[170,70,65] if (i//6)%2==0 else [200,200,200]
        result=m.detect(image,np.full(150,4.),1)
        self.assertTrue(result)
        self.assertTrue(any(0.8<=q[2]<=1.8 for q in result))
        self.assertFalse(m.detect(image,np.full(150,4.),-1))
    def test_plain_materials_and_single_transition(self):
        image=np.full((150,120,3),90,dtype=np.uint8)
        edge=np.full(150,4.)
        image[:,84:88]=[180,44,40]
        self.assertFalse(m.detect(image,edge,1))
        image[75:,84:88]=[200,200,200]
        self.assertFalse(m.detect(image,edge,1))
if __name__=="__main__":unittest.main()
