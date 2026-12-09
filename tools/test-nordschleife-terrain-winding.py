"""Regression checks for the terrain winding at browser precision."""
import importlib.util
import unittest
from pathlib import Path
import numpy as np
spec=importlib.util.spec_from_file_location("cutout",Path(__file__).with_name("build-nordschleife-road-cutout.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)

class TerrainWinding(unittest.TestCase):
    def test_inverted_faces_repaired_without_moving_vertices(self):
        p=[0,5,0,1,6,0,0,5,1,1,6,1]
        idx,flipped,removed=m.orient_exported_triangles(p,[0,1,2,1,2,3])
        self.assertEqual(flipped,1)
        self.assertEqual(removed,0)
        t=np.asarray(p).reshape(-1,3)[np.asarray(idx).reshape(-1,3)]
        self.assertTrue(np.all(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])[:,1]>0))
    def test_float32_collapsed_sliver(self):
        p=[4000,5,4000,4000.00001,5,4000,4000,5,4001,4001,5,4000]
        idx,flipped,removed=m.orient_exported_triangles(p,[0,2,1,0,2,3])
        self.assertEqual(removed,1)
        self.assertEqual(idx,[0,2,3])
if __name__=="__main__":unittest.main()
