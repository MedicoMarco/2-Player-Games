import importlib.util
import unittest
from pathlib import Path
import numpy as np
from shapely.geometry import box
spec=importlib.util.spec_from_file_location("openings",Path(__file__).with_name("build-nordschleife-tunnel-openings.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)

class TestOpenings(unittest.TestCase):
    def tile(self):
        return m.Tile({"positions":[0,10,0,20,10,0,0,10,20,20,10,20],
                       "indices":[0,2,1,1,2,3]})
    def section(self):
        return {"centerXZ":[5,10],"normalXZ":[0,1],"outwardXZ":[1,0],
                "floorM":9.2,"widthM":3,"heightM":2.2}
    def test_exact_cut_and_original_tile_unchanged(self):
        t=self.tile();hole=box(5,8,11,12)
        d=t.cut([hole])
        self.assertAlmostEqual(d["portalCutAreaM2"],24)
        v=np.asarray(d["positions"]).reshape(-1,3)
        tris=v[np.asarray(d["indices"]).reshape(-1,3)]
        self.assertAlmostEqual(sum(m.Polygon(q[:,[0,2]]).area for q in tris),376)
        self.assertEqual(len(t.data["indices"]),6)
        self.assertTrue(np.allclose(v[:,1],10))
    def test_approach_grade_and_protection(self):
        t=self.tile()
        p,data=m.opening(self.section(),t,box(0,0,1,1))
        self.assertAlmostEqual(p.area,21.)
        self.assertLess(data["maxGrade"],.18)
        self.assertTrue(data["retainingWalls"])
        self.assertIsNone(m.opening(self.section(),t,box(6,8,7,12)))
    def test_grade_limited_ramp_follows_shallow_dip(self):
        s=np.linspace(0,10,41)
        base=np.repeat((10-.5*np.maximum(0,1-np.abs(s-5)/3))[:,None],9,axis=1)
        y=m.ramp_profile(s,base,10)
        self.assertIsNotNone(y)
        self.assertTrue(np.allclose(y[0],10))
        self.assertTrue(np.allclose(y[-1],10))
        self.assertLessEqual(np.max(y-base),.12)
        self.assertLessEqual(np.max(np.abs(np.diff(y,axis=0))/.25),.180001)
    def test_reject_unreachable_deep_dip(self):
        s=np.linspace(0,10,41)
        base=np.full((41,9),10.)
        base[20]=5.
        self.assertIsNone(m.ramp_profile(s,base,10))
    def test_bounded_fill_keeps_portal_and_end_elevations(self):
        s=np.linspace(0,10,41)
        base=np.full((41,9),10.)
        base[0]=9.6
        self.assertIsNone(m.ramp_profile(s,base,10.))
        y=m.ramp_profile(s,base,10.,max_fill=.6)
        self.assertIsNotNone(y)
        self.assertTrue(np.allclose(y[0],10.))
        self.assertTrue(np.allclose(y[-1],base[-1]))
        self.assertLessEqual(np.max(y-base),.600001)
        base[0]=9.
        self.assertIsNone(m.ramp_profile(s,base,10.,max_fill=.6))
    def test_reject_unsupported_ramp(self):
        s=self.section();s["floorM"]=11
        self.assertIsNone(m.opening(s,self.tile(),box(0,0,1,1)))
if __name__=="__main__":unittest.main()
