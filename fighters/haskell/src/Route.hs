module Route (run) where

import Control.Monad (foldM, replicateM)
import Control.Monad.ST (runST)
import Control.Monad.State.Strict (evalState)
import Data.IntPSQ qualified as Q
import Data.Vector qualified as V
import Data.Vector.Unboxed qualified as U
import Data.Vector.Unboxed.Mutable qualified as M
import Data.Word
import Kit

roads :: Int -> Int -> Dice [(Int, Word32)]
roads n i = do
    edges <- replicateM 4 $ do
        to <- fromIntegral <$> roll
        cost <- high 8
        pure (to `mod` n, 1 + fromIntegral cost)
    pure (edges ++ [((i+1) `mod` n, 200)])

run :: Word32 -> Int -> Word32
run seed n = runST $ do
    let graph = evalState (V.generateM n (roads n)) seed
    best <- M.replicate n maxBound
    M.write best 0 0
    let relax far queue (to, cost) = do
            old <- M.read best to
            let new = far + cost
            if new >= old then pure queue else do
                M.write best to new
                pure $! Q.insert to new () queue
        visit queue = case Q.minView queue of
            Nothing -> U.foldl' combine 0 <$> U.freeze best
            Just (at, far, (), rest) -> foldM (relax far) rest (graph V.! at) >>= visit
    visit (Q.singleton 0 0 ())
