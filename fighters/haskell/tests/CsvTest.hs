module CsvTest (tests) where

import Test.HUnit
import Csv qualified

tests :: Test
tests = "csv" ~: TestList
    [ Csv.run 1 20 ~?= 0x1ab336bb
    , Csv.run 9 20 ~?= 0x0bbafe57
    , Csv.run 2026 20 ~?= 0x17b9509d
    ]
