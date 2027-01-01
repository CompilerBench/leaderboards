module Sort (run) where

import Data.Bits
import Data.List (sortBy)
import Data.Ord (Down(..), comparing)
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = foldHash [key `xor` i | (key, i) <- sortBy (comparing (\(k, j) -> (k, Down j))) records]
  where
    records = zip (map (`shiftR` 20) (take n (rolls seed))) [0 ..]
