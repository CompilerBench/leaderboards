module MixTest (tests) where

import Test.HUnit
import Mix qualified

tests :: Test
tests = "mix" ~: TestList
    [ Mix.run 1 50 ~?= 0x18d7f22c
    , Mix.run 9 50 ~?= 0xa3033a3c
    , Mix.run 2026 50 ~?= 0x8ba33c0d
    ]
