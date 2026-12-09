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
    def test_dom_bridge_deck_and_clearance(self):
        r=route()
        line=LineString([(50,-15),(50,15)])
        review={"status":"upper-surface-review-not-survey","id":"way/29898554","offsetsM":list(range(-5,6)),
                "crossingBridgeStationM":15.,"candidateRoadElevationM":500.,
                "profiles":[{"stationM":i,"upperSurfaceM":[506.]*11} for i in range(31)]}
        mesh,reason=b.dom_bridge_mesh(r,line,review)
        self.assertIsNone(reason)
        self.assertTrue(mesh["deck"])
        self.assertAlmostEqual(np.asarray(mesh["deck"]).reshape(-1,3)[:,1].min(),506.)
        # A single outer sample at the last station can pick up adjoining
        # terrain; two agreeing central values are still required.
        from copy import deepcopy
        noisy=deepcopy(review)
        noisy["profiles"][-1]["upperSurfaceM"][4]+=0.55
        self.assertIsNone(b.dom_bridge_mesh(r,line,noisy)[1])
        interior=deepcopy(review)
        interior["profiles"][10]["upperSurfaceM"][4]+=0.55
        self.assertEqual(b.dom_bridge_mesh(r,line,interior)[1],"dom-inconsistent-deck")
        ambiguous=deepcopy(review)
        ambiguous["profiles"][-1]["upperSurfaceM"][4]+=0.55
        ambiguous["profiles"][-1]["upperSurfaceM"][6]-=0.55
        self.assertEqual(b.dom_bridge_mesh(r,line,ambiguous)[1],"dom-inconsistent-deck")
        wrong={**review,"crossingBridgeStationM":14.}
        self.assertEqual(b.dom_bridge_mesh(r,line,wrong)[1],"dom-registration")
        low={**review,"profiles":[{"stationM":i,"upperSurfaceM":[502.]*11} for i in range(31)]}
        self.assertEqual(b.dom_bridge_mesh(r,line,low)[1],"primary-overlap-or-clearance")
        incomplete={**review,"profiles":review["profiles"][:-3]}
        self.assertEqual(b.dom_bridge_mesh(r,line,incomplete)[1],"dom-profile-coverage")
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
