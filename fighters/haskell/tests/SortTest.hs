module SortTest (tests) where

import Test.HUnit
import Sort qualified

tests :: Test
tests = "sort" ~: TestList
    [ Sort.run 1 100 ~?= 0x4469fb69
    , Sort.run 9 100 ~?= 0xf1ab87d8
    , Sort.run 2026 100 ~?= 0xd0eca2f6
    ]
