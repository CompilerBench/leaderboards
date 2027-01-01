module MarkdownTest (tests) where

import Test.HUnit
import Markdown qualified

tests :: Test
tests = "markdown" ~: TestList
    [ Markdown.run 1 40 ~?= 0xadd0e289
    , Markdown.run 9 40 ~?= 0xcea4829b
    , Markdown.run 2026 40 ~?= 0x2030048c
    ]
