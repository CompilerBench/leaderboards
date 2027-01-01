module JsonTest (tests) where

import Test.HUnit
import Json qualified

tests :: Test
tests = "json" ~: TestList
    [ Json.run 1 20 ~?= 0xf791ede3
    , Json.run 9 20 ~?= 0x3b2fa895
    , Json.run 2026 20 ~?= 0x23ed4cba
    ]
