module ShapesTest (tests) where

import Test.HUnit
import Shapes qualified

tests :: Test
tests = "shapes" ~: TestList
    [ Shapes.run 1 2000 ~?= 0xe1c9c808
    , Shapes.run 9 2000 ~?= 0xf7de4a34
    , Shapes.run 2026 2000 ~?= 0x76c67dff
    ]
