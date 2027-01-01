module Digest (run) where

import Crypto.Hash.SHA256 (hash)
import Data.ByteString qualified as B
import Data.List (iterate')
import Data.Word
import Kit

run :: Word32 -> Int -> Int -> Word32
run seed n rounds = B.foldl' (\x b -> x * 256 + fromIntegral b) 0 (B.take 4 digest)
  where digest = iterate' hash (hash (bytes seed n)) !! rounds
