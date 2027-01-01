module Base64Test (tests) where

import Test.HUnit
import Base64 qualified

tests :: Test
tests = "base64" ~: TestList
    [ Base64.run 1 100 ~?= 0x591991d7
    , Base64.run 9 100 ~?= 0xf282c169
    , Base64.run 2026 100 ~?= 0x0cf7e580
    ]
