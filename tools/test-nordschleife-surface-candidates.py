"""Synthetic tests: candidate quality and periodic metric reconstruction."""
import importlib.util
import unittest
from pathlib import Path
import numpy as np
spec=importlib.util.spec_from_file_location("surface",Path(__file__).with_name("build-nordschleife-surface-candidates.py"))
surface=importlib.util.module_from_spec(spec);spec.loader.exec_module(surface)
def candidate(i,l=4,r=5,status="candidate-needs-review"):
    return {"sampleIndex":i,"leftM":l,"rightM":r,"status":status,"chainageM":i*2}
class TestSurface(unittest.TestCase):
    def test_interpolation_wrap_and_gaps(self):
        w,s=surface.cyclic_widths(100,[candidate(96),candidate(4),candidate(40,5,4),candidate(44,5,4),candidate(60,status="ambiguous-needs-review")])
        self.assertEqual(s[0],2);self.assertEqual(s[20],0);self.assertEqual(s[42],2);self.assertEqual(s[60],0)
        np.testing.assert_allclose(w[0],[4,5]);np.testing.assert_allclose(w[20],[4.5,4.5])
    def test_regularized_width_transition_is_continuous(self):
        w,s=surface.cyclic_widths(100,[candidate(98,8,7),candidate(2,8,7),candidate(50,3,3)])
        regularized,change=surface.regularize_widths(w,s,np.full(100,2.0))
        self.assertLessEqual(np.abs(np.roll(regularized,-1,axis=0)-regularized).max(),.320001)
        self.assertTrue(np.all(regularized>=2.4))
        self.assertGreater(change.max(),.35)
        self.assertEqual(s[20],0)
    def test_fixed_offset_filter_does_not_mix_changing_widths(self):
        off=np.arange(-24,25,dtype=float)
        raw=np.tile(500+.24*off,(32,1))
        w=np.tile([3.,4.],(32,1))
        w[16:]=[7.,8.]
        _,y,smooth=surface.fit_surface(raw,w)
        np.testing.assert_allclose(smooth,y)
    def test_preserve_nonplanar_cross_section(self):
        off=np.arange(-24,25,dtype=float)
        raw=np.tile(500+.12*off+.007*off**2,(32,1))
        width=np.tile([4.,5.],(32,1))
        offsets,y,smooth=surface.fit_surface(raw,width)
        np.testing.assert_allclose(y,smooth)
        self.assertAlmostEqual(y[0,3],500)
        self.assertAlmostEqual(y[0,0],500-.48+.112)
        self.assertAlmostEqual(y[0,-1],500+.6+.175)
        self.assertGreater(y[0,-1]-y[0,3],y[0,3]-y[0,0])
    def test_periodic_surface_flags_and_no_false_approval(self):
        n=100;t=np.arange(n)*2*np.pi/n;r=100/np.pi
        points=np.column_stack((np.arange(n)*2,r*np.sin(t),r*np.cos(t),np.full(n,500)))
        points=np.vstack((points,[200,*points[0,1:]]))
        raw=np.full((n,49),20000,dtype=int);raw[30,:]+=200
        ref={"status":"georeferenced-bare-earth-reference","samples":points.tolist(),"crs":"EPSG:25832","originUTM":[354000,5578000]}
        lateral={"status":"bare-earth-not-road","rows":raw.tolist(),"unitsPerMeter":100,"heightBaseM":300,"offsetM":list(range(-24,25)),"chainageM":list(range(0,200,2))}
        edges={"status":"unreviewed-edge-candidates","candidates":[candidate(0),candidate(4)]}
        d=surface.build(ref,lateral,edges)
        self.assertEqual(len(d["rows"]),101);self.assertEqual(d["rows"][0][1:],d["rows"][-1][1:])
        self.assertFalse(d["widthVerified"]);self.assertFalse(d["heightVerified"]);self.assertFalse(d["bankVerified"])
        self.assertGreater(d["counts"]["gradeReview"],0);self.assertGreater(d["counts"]["fallback"],0)
        edges["candidates"][0]["chainageM"]=10
        with self.assertRaises(ValueError):surface.build(ref,lateral,edges)
if __name__=="__main__":unittest.main()
