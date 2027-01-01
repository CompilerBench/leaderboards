module RegexTest (tests) where

import Test.HUnit
import Regex qualified

tests :: Test
tests = "regex" ~: TestList
    [ Regex.run 1 50 ~?= 0x87205c18
    , Regex.run 9 50 ~?= 0x6b5d1a4e
    , Regex.run 2026 50 ~?= 0x09eb6b7f
    ]
