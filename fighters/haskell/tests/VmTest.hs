module VmTest (tests) where

import Test.HUnit
import Vm qualified

tests :: Test
tests = "vm" ~: TestList
    [ Vm.run 1 50 ~?= 0xdda98940
    , Vm.run 9 50 ~?= 0x7d1037e7
    , Vm.run 2026 50 ~?= 0x65ab6881
    ]
