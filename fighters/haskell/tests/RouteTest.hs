module RouteTest (tests) where

import Test.HUnit
import Route qualified

tests :: Test
tests = "route" ~: TestList
    [ Route.run 1 50 ~?= 0x0121baa8
    , Route.run 9 50 ~?= 0x40d3c8e8
    , Route.run 2026 50 ~?= 0x5f766293
    ]
