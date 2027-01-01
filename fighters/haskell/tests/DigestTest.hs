module DigestTest (tests) where

import Test.HUnit
import Digest qualified

tests :: Test
tests = "digest" ~: TestList
    [ Digest.run 1 100 3 ~?= 0x096af1d8
    , Digest.run 9 100 3 ~?= 0x26031f4c
    , Digest.run 2026 100 3 ~?= 0xe3742221
    ]
