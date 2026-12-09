import importlib.util
import unittest
from pathlib import Path
import numpy as np
from shapely.geometry import LineString
spec=importlib.util.spec_from_file_location("bridges",Path(__file__).with_name("build-nordschleife-bridges.py"))
b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)

def route():
    # Rectangular artificial circuit; test section well away from corners.
    xy=[(x,0) for x in range(0,101,2)]+[(100,z) for z in range(2,101,2)]+[(x,100) for x in range(98,-1,-2)]+[(0,z) for z in range(98,-1,-2)]
    rows=np.zeros((len(xy),16))
    rows[:,1:3]=xy;rows[:,0]=np.arange(len(xy))*2
    rows[:,3:5]=[0,-1];rows[:,5:7]=4;rows[:,7:14]=500
    return b.Route(rows)
class TestBridges(unittest.TestCase):
    def test_primary_sides_preserve_surface_height(self):
        r=route()
        m,ext=b.main_mesh(r,LineString([(20,0),(40,0)]))
        self.assertEqual(len(m["deck"]),0)
        self.assertGreater(len(m["structure"]),0)
        y=np.array(m["structure"]).reshape(-1,3)[:,1]
        self.assertAlmostEqual(y.max(),500.18,places=3)
        self.assertAlmostEqual(y.min(),499.53,places=3)
    def test_reject_adjacent_pit_lane_as_primary(self):
        self.assertIsNone(b.main_mesh(route(),LineString([(20,6),(40,6)])))
    def test_sparse_bridge_chord_cannot_cut_corner(self):
        r=route()
        chord=LineString([(94,0),(100,6)])
        self.assertIsNone(b.main_mesh(r,chord))
        following=LineString([(94,0),(100,0),(100,6)])
        self.assertIsNotNone(b.main_mesh(r,following))
    def test_unresolved_alignment_reports_candidate_not_survey(self):
        r=route()
        report=b.unresolved_alignment(r,LineString([(20,6),(40,6)]),8.0,False)
        self.assertEqual(report["candidateEdgeGapM"],[2.0,2.0])
        self.assertEqual(report["routeChainageM"],[20.0,30.0,40.0])
        self.assertEqual(report["midpointXZ"],[30.0,6.0])
        self.assertEqual(report["lengthM"],20.0)
        self.assertEqual(report["candidateWidthM"],8.0)
        self.assertFalse(report["mappedWidthUsed"])
    def test_auxiliary_bridge_clearance(self):
        r=route()
        mesh,reason=b.auxiliary_mesh(r,[(50,500,-15),(50,500,0),(50,500,15)],6)
        self.assertIsNone(mesh);self.assertEqual(reason,"primary-overlap-or-clearance")
        mesh,reason=b.auxiliary_mesh(r,[(50,506,-15),(50,506,0),(50,506,15)],6)
        self.assertIsNone(reason)
        self.assertGreater(len(mesh["deck"]),0)
    def test_reject_steep_approach(self):
        mesh,reason=b.auxiliary_mesh(route(),[(20,500,20),(25,510,20)],3)
        self.assertIsNone(mesh);self.assertEqual(reason,"endpoint-grade")
    def test_adjacent_pit_clipped_without_main_overlap(self):
        r=route()
        mesh,reason=b.adjacent_pit_mesh(r,[(20,500,6.8),(30,500,6.8),(40,500,6.8)],6)
        self.assertIsNone(reason)
        deck=np.array(mesh["deck"]).reshape(-1,3)
        self.assertTrue(np.all(deck[:,2]>=4.1199))
        self.assertAlmostEqual(deck[:,1].max(),500.18,places=3)
    def test_pit_crossing_rejected(self):
        r=route()
        mesh,reason=b.adjacent_pit_mesh(r,[(20,500,6.8),(30,500,0),(40,500,-6.8)],6)
        self.assertIsNone(mesh)
        self.assertIsNotNone(reason)
    def test_pit_excessive_overlap_rejected(self):
        r=route()
        mesh,reason=b.adjacent_pit_mesh(r,[(20,500,4.2),(40,500,4.2)],8)
        self.assertIsNone(mesh)
        self.assertEqual(reason,"pit-excessive-clipping")
if __name__=="__main__":unittest.main()
