import importlib.util
import unittest
from pathlib import Path
import numpy as np
spec=importlib.util.spec_from_file_location("refine",Path(__file__).with_name("refine-nordschleife-road-detail.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class DetailTest(unittest.TestCase):
    def inputs(self):
        n=20
        rows=[[2*i,0,0,1,0,5,5,*([500]*7),1,0] for i in range(n+1)]
        ground=np.full((n,49),20000,dtype=int)
        # 4 cm residual between existing height anchors.
        ground[:,25]=20004
        surface={"rows":rows,"originUTM":[1,2]}
        lateral={"rows":ground.tolist(),"unitsPerMeter":100,"heightBaseM":300,"chainageM":[2*i for i in range(n)],"offsetM":list(range(-24,25)),"status":"bare-earth-not-road"}
        local={"status":"local-dgm1-road-detail-candidates","columns":25,"originUTM":[1,2],"profiles":{"5":[500]*25}}
        return surface,lateral,local
    def test_persistent_signal(self):
        s,l,d=self.inputs();out=m.build(s,l,d)
        self.assertGreater(out["fullRouteRefinement"]["addedProfiles"],0)
        self.assertEqual(out["profiles"]["5"],d["profiles"]["5"])
        for h in out["profiles"].values():self.assertEqual(np.asarray(h)[m.ANCHORS].tolist(),[500]*7)
    def test_flagged_and_fallback_unchanged(self):
        s,l,d=self.inputs()
        for row in s["rows"]:row[14]=0
        self.assertEqual(m.build(s,l,d)["profiles"],d["profiles"])
        for row in s["rows"]:row[14]=1;row[15]=2
        self.assertEqual(m.build(s,l,d)["profiles"],d["profiles"])
    def test_isolated_noise_rejected(self):
        s,l,d=self.inputs()
        l["rows"]=[[20000]*49 for _ in l["rows"]]
        l["rows"][10][25]=20005
        self.assertEqual(m.build(s,l,d)["profiles"],d["profiles"])
if __name__=="__main__":unittest.main()
