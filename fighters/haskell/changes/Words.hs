module Words (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.List (sortOn)
import Data.Ord (Down(..))
import Data.HashMap.Strict qualified as H
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = foldHash [hashText w + c | (w, c) <- take 10 ranked]
  where
    ranked = sortOn (\(w, c) -> (Down c, w)) (H.toList counts)
    counts = H.fromListWith (+) [(w, 1) | w <- evalState (replicateM n word) seed]
