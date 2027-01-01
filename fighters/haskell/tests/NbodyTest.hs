module NbodyTest (tests) where

import Test.HUnit
import Nbody qualified

tests :: Test
tests = "nbody" ~: TestList
    [ Nbody.run 1 10 ~?= 0x00347cb1
    , Nbody.run 9 10 ~?= 0x0034cda5
    , Nbody.run 2026 10 ~?= 0x0037d10c
    ]
