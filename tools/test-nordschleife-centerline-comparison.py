import importlib.util
import unittest
from pathlib import Path
import numpy as np
spec=importlib.util.spec_from_file_location("compare",Path(__file__).with_name("compare-nordschleife-centerlines.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)

class TestRegistration(unittest.TestCase):
    def source(self):
        a=np.arange(360)*np.pi/180
        return np.column_stack((150*np.cos(a)+18*np.cos(2*a),85*np.sin(a)+8*np.sin(3*a)))
    def surface(self,xy):
        xy=m.closed(xy)
        stations=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))]
        return {"rows":np.column_stack((stations,xy)).tolist(),"originUTM":[1,2]}
    def test_rigid_phase_reversed(self):
        x=self.source()
        a=.72;rot=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])
        y=np.roll(x[::-1],54,axis=0)@rot+[1500,-1200]
        report=m.compare(self.surface(y),x)
        self.assertAlmostEqual(report["sourceLengthM"],report["targetLengthM"],places=5)
        self.assertLess(report["targetToSource"]["p95M"],.15)
    def test_scale_is_not_silently_removed(self):
        x=self.source()
        report=m.compare(self.surface(x*1.04),x)
        self.assertGreater(report["targetToSource"]["medianM"],2)
        self.assertGreater(report["targetLengthM"],report["sourceLengthM"]*1.039)
        self.assertFalse(report["verified"])
    def test_read_real_repository_csv(self):
        path=Path(__file__).resolve().parents[1]/"docs/nordschleife/centerline-osm.csv"
        rows=m.read_planar_csv(path)
        self.assertEqual(len(rows),4144)
        self.assertEqual(rows[0,0],0)
        self.assertEqual(rows[-1,0],20715)
if __name__=="__main__":unittest.main()
