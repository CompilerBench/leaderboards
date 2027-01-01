module LruTest (tests) where

import Test.HUnit
import Lru qualified

tests :: Test
tests = "lru" ~: TestList
    [ Lru.run 1 10 200 ~?= 0xf352ff62
    , Lru.run 9 10 200 ~?= 0x8b90ff8e
    , Lru.run 2026 10 200 ~?= 0x72c6d165
    ]
