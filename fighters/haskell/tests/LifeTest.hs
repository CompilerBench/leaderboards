module LifeTest (tests) where

import Test.HUnit
import Life qualified

tests :: Test
tests = "life" ~: TestList
    [ Life.run 1 16 4 ~?= 0x63ecb126
    , Life.run 9 16 4 ~?= 0x0d6b5feb
    , Life.run 2026 16 4 ~?= 0xcf00c721
    ]
