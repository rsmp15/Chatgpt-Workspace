"""Pure offline tests, no Studio or render mutation."""
import json, unittest, pathlib
from render_v8 import TOTAL,FPS,D,SHOTS,expected
class Timeline(unittest.TestCase):
    def test_contiguous(self):
        self.assertEqual(SHOTS[0]["t0"],0)
        self.assertAlmostEqual(SHOTS[-1]["t1"],D,places=3)
        for a,b in zip(SHOTS,SHOTS[1:]):self.assertEqual(a["t1"],b["t0"])
    def test_every_frame_exactly_one(self):
        self.assertEqual(TOTAL,3332)
        for i in range(TOTAL):
            t=i/FPS
            self.assertEqual(sum(s["t0"]<=t<s["t1"] for s in SHOTS),1)
            self.assertEqual(expected(t),next(s["label"] for s in SHOTS if s["t0"]<=t<s["t1"]))
    def test_original_gap_regression(self):
        self.assertEqual(expected(5.333),"hook_2")
        self.assertEqual(expected(11.0),"signs_2")
        self.assertEqual(expected(53.917),"vault_2")
        self.assertEqual(expected(93.25),"pull_2")
    def test_unique(self):self.assertEqual(len(set(s["label"] for s in SHOTS)),60)
if __name__=="__main__":unittest.main()
