module Words (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.Bits (xor)
import Data.HashMap.Strict qualified as H
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = sum [hashText w * c * c | (w, c) <- H.toList counts] `xor` fromIntegral (H.size counts)
  where
    counts = H.fromListWith (+) [(w, 1) | w <- evalState (replicateM n word) seed]
