module Life (run) where

import Data.Bits (shiftR)
import Data.Vector.Unboxed qualified as U
import Data.Word
import Kit

run :: Word32 -> Int -> Int -> Word32
run seed size rounds = U.foldl' combine 0 (iterate step grid !! rounds)
  where
    grid = U.fromListN (size*size) [if shiftR x 30 == 0 then 1 else 0 | x <- rolls seed]
    step cells = U.generate (size*size) $ \i ->
        let (y, x) = i `divMod` size
            at a b = cells U.! ((a `mod` size)*size + b `mod` size)
            near = at (y-1) (x-1) + at (y-1) x + at (y-1) (x+1)
                 + at y (x-1)                  + at y (x+1)
                 + at (y+1) (x-1) + at (y+1) x + at (y+1) (x+1)
        in if near == 3 || near == 2 && cells U.! i == 1 then 1 else 0
