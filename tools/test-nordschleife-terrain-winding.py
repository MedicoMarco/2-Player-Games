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
class TerrainTransitions(unittest.TestCase):
    def test_verge_and_original_ground(self):
        for edge,base in [(600.,594.),(594.,600.),(600.,599.8)]:
            self.assertEqual(m.transition_height(edge,base,0),edge)
            self.assertEqual(m.transition_height(edge,base,.65),edge)
            self.assertEqual(m.transition_height(edge,base,18),base)
            h=np.array([m.transition_height(edge,base,d) for d in np.linspace(0,18,181)])
            self.assertTrue(np.all(h>=min(edge,base)))
            self.assertTrue(np.all(h<=max(edge,base)))
            self.assertTrue(np.all(np.diff(h)*(base-edge)>=-1e-8))
    def test_large_height_difference_no_immediate_steep_cliff(self):
        h=np.array([m.transition_height(600,594,d) for d in np.linspace(0,18,181)])
        self.assertLess(np.max(np.abs(np.diff(h))/.1),.6)
if __name__=="__main__":unittest.main()
