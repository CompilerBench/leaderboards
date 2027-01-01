module DatesTest (tests) where

import Test.HUnit
import Dates qualified

tests :: Test
tests = "dates" ~: TestList
    [ Dates.run 1 20 ~?= 0xcf77366d
    , Dates.run 9 20 ~?= 0x10e41e19
    , Dates.run 2026 20 ~?= 0x02a64521
    ]
