module TreesTest (tests) where

import Test.HUnit
import Trees qualified

tests :: Test
tests = "trees" ~: TestList
    [ Trees.run 1 4 2 ~?= 0x1675ebf7
    , Trees.run 9 4 2 ~?= 0x176ad8af
    , Trees.run 2026 4 2 ~?= 0xa72148fc
    ]
