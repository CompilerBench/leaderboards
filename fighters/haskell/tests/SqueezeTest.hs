module SqueezeTest (tests) where

import Test.HUnit
import Squeeze qualified

tests :: Test
tests = "squeeze" ~: TestList
    [ Squeeze.run 1 200 ~?= 0x49bb9b88
    , Squeeze.run 9 200 ~?= 0x5bc7375a
    , Squeeze.run 2026 200 ~?= 0x42df79ba
    ]
