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
    def test_manual_bands_are_hash_locked_and_outside_road(self):
        rows=np.zeros((2,16));rows[:,0]=[0,500];rows[:,5:7]=5.8
        atlas={"stepM":.2,"halfWidthM":12,"size":[120,1270],"textureLengthM":254}
        digest="806aae0acaf84c53fe2581723a8b2cfa7b21a4d62926c54ec482e38dfc185fb5"
        entry={"sha256":digest,"chunk":0,"startM":0,"endM":250}
        regions=k.visual_bands(rows,entry,atlas)
        self.assertEqual(len(regions),1)
        poly,side,lo,hi=regions[0]
        self.assertEqual(side,-1)
        self.assertAlmostEqual(lo,144.)
        self.assertAlmostEqual(hi,166.)
        self.assertLessEqual(poly.bounds[2],31/120+1e-10)
        self.assertFalse(k.visual_bands(rows,{**entry,"sha256":"0"*64},atlas))
        self.assertFalse(k.visual_bands(rows,{**entry,"chunk":1},atlas))
        rows[:,5]=8
        self.assertFalse(k.visual_bands(rows,entry,atlas))
    def test_visual_right_kerb_is_clipped_to_outside(self):
        rows=np.zeros((2,16));rows[:,0]=[0,2000];rows[:,5:7]=3.8
        atlas={"stepM":.2,"halfWidthM":12,"size":[120,1270],"textureLengthM":254}
        digest="a58317685d6746774e9da38bd1854560cca59f260d8181b8d434f5df00c49b0b"
        entry={"sha256":digest,"chunk":2,"startM":500,"endM":750}
        regions=k.visual_bands(rows,entry,atlas)
        self.assertTrue(regions)
        for poly,side,lo,hi in regions:
            self.assertEqual(side,1)
            self.assertGreaterEqual(poly.bounds[0],79/120-1e-10)
            self.assertGreaterEqual(lo,640.)
            self.assertLessEqual(hi,696.)
        rows[:,6]=5.
        self.assertFalse(k.visual_bands(rows,entry,atlas))
    def test_visual_reference_reuse_requires_unchanged_side_and_source(self):
        old=np.zeros((501,16));old[:,0]=np.arange(501);old[:,5:7]=4
        revised=old.copy();revised[140:170,6]=3.5
        atlas={"sourceAerialSha256":"a","originUTM":[0,0],"stepM":.2,"halfWidthM":12,"size":[120,1270],"textureLengthM":254,"chunkM":250}
        e={"chunk":0,"startM":0,"endM":250,"sha256":"806aae0acaf84c53fe2581723a8b2cfa7b21a4d62926c54ec482e38dfc185fb5"}
        self.assertTrue(k.unchanged_visual_reference(revised,old,e,e,atlas,atlas))
        revised[150,5]=3.5
        self.assertFalse(k.unchanged_visual_reference(revised,old,e,e,atlas,atlas))
        self.assertFalse(k.unchanged_visual_reference(old,old,e,e,atlas,{**atlas,"sourceAerialSha256":"b"}))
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
