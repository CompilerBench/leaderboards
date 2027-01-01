module TestMain (main) where

import Test.HUnit
import Base64Test qualified
import BigintTest qualified
import CsvTest qualified
import DatesTest qualified
import DigestTest qualified
import FilesTest qualified
import JsonTest qualified
import LifeTest qualified
import LruTest qualified
import MarkdownTest qualified
import MatrixTest qualified
import MixTest qualified
import NbodyTest qualified
import ParseTest qualified
import RegexTest qualified
import RouteTest qualified
import ShapesTest qualified
import SieveTest qualified
import SnapshotsTest qualified
import SortTest qualified
import SqueezeTest qualified
import TreesTest qualified
import VmTest qualified
import WordsTest qualified

main :: IO ()
main = runTestTTAndExit $ TestList
    [ MixTest.tests
    , NbodyTest.tests
    , MatrixTest.tests
    , SieveTest.tests
    , SortTest.tests
    , WordsTest.tests
    , RouteTest.tests
    , LifeTest.tests
    , TreesTest.tests
    , ShapesTest.tests
    , LruTest.tests
    , SnapshotsTest.tests
    , ParseTest.tests
    , VmTest.tests
    , MarkdownTest.tests
    , SqueezeTest.tests
    , RegexTest.tests
    , BigintTest.tests
    , JsonTest.tests
    , DigestTest.tests
    , CsvTest.tests
    , Base64Test.tests
    , DatesTest.tests
    , FilesTest.tests
    ]
