module BigintTest (tests) where

import Test.HUnit
import Bigint qualified

tests :: Test
tests = "bigint" ~: TestList
    [ Bigint.run 1 5 2 ~?= 0xb8b10f3d
    , Bigint.run 9 5 2 ~?= 0x0821646c
    , Bigint.run 2026 5 2 ~?= 0x9079bbb2
    ]
