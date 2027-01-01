module Lru (run) where

import Data.Bits (shiftR)
import Data.IntPSQ qualified as Q
import Data.List (foldl')
import Data.Word
import Kit

run :: Word32 -> Int -> Int -> Word32
run seed room steps = snd (foldl' visit (Q.empty, 0) (zip [0 .. steps-1] (rolls seed)))
  where
    visit (!cache, !total) (now, x) =
        let key = fromIntegral (shiftR x 8) `mod` (room*2)
            store = Q.insert key now
            trim = if Q.size cache == room then Q.deleteMin cache else cache
        in case Q.lookup key cache of
            Just (_, entry@(value, since))
                | now - since < room -> (store entry cache, combine total value)
                | otherwise -> (store (x, now) cache, combine total 1)
            Nothing -> (store (x, now) trim, combine total 1)
