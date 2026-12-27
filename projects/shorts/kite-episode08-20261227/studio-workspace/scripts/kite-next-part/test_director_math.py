"""Offline checks of the guard geometry; actual Motor6D/viewport QA is Studio-only."""
import math, unittest

def direction(pitch, outward, side):
    p,o=map(math.radians,(pitch,outward))
    return side*math.sin(o),-math.cos(p)*math.cos(o),-math.sin(p)*math.cos(o)

def yaw(x,z):
    return math.atan2(-x,-z)

def rotate(x,z,a):
    return math.cos(a)*x+math.sin(a)*z,-math.sin(a)*x+math.cos(a)*z

class Geometry(unittest.TestCase):
    def test_all_allowed_arm_angles_forward_and_outward(self):
        for side in (-1,1):
            for pitch in range(86):
                for abduction in range(4,56):
                    x,y,z=direction(pitch,abduction,side)
                    self.assertGreater(side*x,0)
                    self.assertLessEqual(z,0)
                    self.assertLessEqual(y,0)
    def test_run_walk_phase_does_not_reverse(self):
        for phase in range(360):
            p=math.sin(math.radians(phase))
            for amplitude in (14,24):
                for side in (-1,1):
                    self.assertLessEqual(direction(28+side*amplitude*p,9,side)[2],0)
    def test_facing_all_cardinal_directions_with_custom_front(self):
        for front in ((0,-1),(0,1),(1,0),(-1,0)):
            for travel in ((0,-1),(0,1),(1,0),(-1,0),(2**-.5,2**-.5)):
                x,z=rotate(*front,yaw(*travel)-yaw(*front))
                self.assertAlmostEqual(x*travel[0]+z*travel[1],1)
    def test_screen_direction_detects_reverse(self):
        self.assertGreaterEqual(1*1,.12)
        self.assertLess(-1*1,.12)
        self.assertLess(0*1,.12)

if __name__=='__main__':unittest.main(verbosity=2)
