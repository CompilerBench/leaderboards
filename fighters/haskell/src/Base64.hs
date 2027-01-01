module Base64 (run) where

import Data.ByteString.Base64 (decode, encode)
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = if decode text == Right raw then fnv text else 0
  where
    raw = bytes seed n
    text = encode raw
