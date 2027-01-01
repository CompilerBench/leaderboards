module Sieve (run) where

import Control.Monad (foldM, forM_)
import Control.Monad.ST (runST)
import Data.Vector.Unboxed.Mutable qualified as M
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = runST $ do
    let top = n + fromIntegral (seed `mod` 1000)
    crossed <- M.replicate (top + 1) False
    let visit total i = do
            marked <- M.read crossed i
            if marked then pure total else do
                forM_ [i*i, i*i+i .. top] $ \k -> M.write crossed k True
                pure $! combine total (fromIntegral i)
    foldM visit 0 [2 .. top+1]
