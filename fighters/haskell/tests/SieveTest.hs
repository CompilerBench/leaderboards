module SieveTest (tests) where

import Test.HUnit
import Sieve qualified

tests :: Test
tests = "sieve" ~: TestList
    [ Sieve.run 1 1000 ~?= 0x0e64703d
    , Sieve.run 9 1000 ~?= 0xbe299b54
    , Sieve.run 2026 1000 ~?= 0x6be20e43
    ]
