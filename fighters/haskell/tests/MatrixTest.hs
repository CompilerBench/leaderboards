module MatrixTest (tests) where

import Test.HUnit
import Matrix qualified

tests :: Test
tests = "matrix" ~: TestList
    [ Matrix.run 1 8 ~?= 0x1937b450
    , Matrix.run 9 8 ~?= 0x3716b440
    , Matrix.run 2026 8 ~?= 0x26c7cb53
    ]
