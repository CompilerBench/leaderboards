module FilesTest (tests) where

import Test.HUnit
import Files qualified

tests :: Test
tests = "files" ~: TestList
    [ TestCase (Files.run 1 20 >>= (@?= 0x8540c784))
    , TestCase (Files.run 9 20 >>= (@?= 0x49280aa7))
    , TestCase (Files.run 2026 20 >>= (@?= 0xf8275eee))
    ]
