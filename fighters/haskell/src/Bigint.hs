module Bigint (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.Bits ((.|.))
import Data.Word
import Kit

run :: Word32 -> Int -> Int -> Word32
run seed n rounds = foldHash $ evalState (replicateM rounds multiply) seed
  where
    number = product <$> replicateM n (toInteger . (.|. 1) <$> roll)
    multiply = do
        a <- number
        b <- number
        pure (hashText (show (a * (b+1))))
