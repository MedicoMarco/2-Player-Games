"""Regression tests for the auxiliary raceway mesh."""
import importlib.util
import unittest
from pathlib import Path
import numpy as np
from shapely.geometry import box, Point
spec=importlib.util.spec_from_file_location("aux",Path(__file__).with_name("build-nordschleife-auxiliary-raceways.py"))
aux=importlib.util.module_from_spec(spec);spec.loader.exec_module(aux)
class Ground:
    origin=np.array([354000.,5578000.])
    def cell(self,e,n,i,j):
        x=(e*100+i)*10-self.origin[0]
        z=(n*100+j)*10-self.origin[1]
        h=lambda a,b:500+.1*a+.2*b
        return h(x,z),h(x+10,z),h(x,z+10),h(x+10,z+10)
class TestAuxiliary(unittest.TestCase):
    def test_exact_terrain_triangles(self):
        surface=box(2,3,18,17)
        mesh=np.asarray(aux.drape(surface,Ground())).reshape(-1,3,3)
        area=0
        for tri in mesh:
            a,b,c=tri
            self.assertGreater(np.cross(b-a,c-a)[1],0)
            for x,y,z in tri:
                self.assertAlmostEqual(y,500+.1*x+.2*z+.075,places=3)
                self.assertTrue(surface.buffer(.001).covers(Point(x,z)))
            area+=np.cross(b-a,c-a)[1]/2
        self.assertAlmostEqual(area,surface.area,places=3)
    def test_primary_road_is_excluded(self):
        rows=np.zeros((5,16))
        rows[:,1:3]=[[0,0],[30,0],[30,30],[0,30],[0,0]]
        rows[:,3:5]=[[0,-1],[1,0],[0,1],[-1,0],[0,-1]]
        rows[:,5:7]=4
        corridor=aux.primary_corridor(rows)
        self.assertTrue(corridor.covers(Point(15,0)))
        self.assertFalse(corridor.covers(Point(15,15)))
        candidate=box(12,-10,18,40).difference(corridor)
        self.assertLess(candidate.intersection(corridor).area,1e-8)
        self.assertGreater(candidate.area,0)
if __name__=="__main__":unittest.main()
