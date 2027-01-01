module ParseTest (tests) where

import Test.HUnit
import Parse qualified

tests :: Test
tests = "parse" ~: TestList
    [ Parse.run 1 50 2 ~?= 0x918887bd
    , Parse.run 9 50 2 ~?= 0x2f8d9551
    , Parse.run 2026 50 2 ~?= 0x8cbe556f
    ]
