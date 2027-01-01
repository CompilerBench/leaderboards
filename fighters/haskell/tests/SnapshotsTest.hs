module SnapshotsTest (tests) where

import Test.HUnit
import Snapshots qualified

tests :: Test
tests = "snapshots" ~: TestList
    [ Snapshots.run 1 50 ~?= 0xe171b969
    , Snapshots.run 9 50 ~?= 0x099ec980
    , Snapshots.run 2026 50 ~?= 0x1c7081bd
    ]
