module Mix (run) where

import Data.Bits
import Data.List (foldl')
import Data.Word

run :: Word32 -> Int -> Word32
run seed steps = foldl' step seed [0 .. steps - 1]
  where
    step x i = (y `xor` shiftR y 15) + (fromIntegral i `xor` 2654435761)
      where y = (x `xor` shiftR x 13) * 1597334677
