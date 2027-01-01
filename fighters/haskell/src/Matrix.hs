module Matrix (run) where

import Data.Bits (shiftR)
import Data.Vector qualified as V
import Data.Vector.Unboxed qualified as U
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = foldHash [truncate (U.sum (U.zipWith (*) a b)) | a <- rows, b <- V.toList columns]
  where
    values :: U.Vector Double
    values = U.fromListN (2*n*n) [fromIntegral (shiftR x 8 `mod` 1000) | x <- rolls seed]
    rows = [U.slice (i*n) n values | i <- [0 .. n-1]]
    columns = V.generate n $ \j -> U.generate n $ \i -> values U.! (n*n + i*n + j)
