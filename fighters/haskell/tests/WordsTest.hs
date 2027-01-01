module WordsTest (tests) where

import Test.HUnit
import Words qualified

tests :: Test
tests = "words" ~: TestList
    [ Words.run 1 100 ~?= 0x2cf3dbba
    , Words.run 9 100 ~?= 0xb3284208
    , Words.run 2026 100 ~?= 0xd96834a6
    ]
