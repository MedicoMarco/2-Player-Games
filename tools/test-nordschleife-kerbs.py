import importlib.util
import unittest
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon
spec=importlib.util.spec_from_file_location("kerbs",Path(__file__).with_name("build-nordschleife-kerbs.py"))
k=importlib.util.module_from_spec(spec);spec.loader.exec_module(k)
class TestKerbs(unittest.TestCase):
    def test_striped_near_edge_detected(self):
        image=np.full((150,120,3),90,dtype=np.uint8)
        edge=np.full(150,4.0)
        for i in range(150):
            image[i,80:84]=[180,44,40] if (i//5)%2==0 else [225,225,225]
        self.assertTrue(k.detect(image,edge,1))
        self.assertFalse(k.detect(image,edge,-1))
    def test_red_only_and_single_white_line_rejected(self):
        image=np.full((150,120,3),90,dtype=np.uint8);edge=np.full(150,4.0)
        image[:,80:84]=[180,44,40]
        self.assertFalse(k.detect(image,edge,1))
        image[:,80:84]=[230,230,230]
        self.assertFalse(k.detect(image,edge,1))
    def test_mesh_follows_plane_and_clips(self):
        shoulder={"positions":[0,10,0,1,11,0,0,10,1],"uv":[0,0,1,0,0,1]}
        poly=Polygon([(0,0),(.5,0),(0,.5)])
        p,uv=k.build_mesh(shoulder,[(poly,1,0,4)])
        self.assertTrue(p)
        pts=np.asarray(p).reshape(-1,3)
        self.assertTrue(np.allclose(pts[:,1],10+pts[:,0]+.04))
        self.assertTrue(np.all(pts[:,0]+pts[:,2]<=.50001))
        self.assertTrue(np.all(np.asarray(uv)>=0))
if __name__=="__main__":unittest.main()
