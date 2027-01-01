module Shapes (run) where

import Control.Monad (foldM)
import Control.Monad.ST (runST)
import Data.Bits
import Data.Vector qualified as V
import Data.Vector.Mutable qualified as M
import Data.Word
import Kit

data Shape = Adder !Word32 | Scaler !Word32 | Turner !Word32 | Counter !Word32 | Mixer !Word32

make :: Word32 -> Shape
make x = case x `mod` 5 of
    0 -> Adder x
    1 -> Scaler x
    2 -> Turner x
    3 -> Counter x
    _ -> Mixer x

hit :: Shape -> Word32 -> (Shape, Word32)
hit (Adder s) x = let y = s + x in (Adder y, shiftR y 3)
hit (Scaler s) x = let y = (s `xor` x) * 31 in (Scaler y, shiftR y 5)
hit (Turner s) x = let y = rotateL s 5 + x in (Turner y, y)
hit (Counter s) x = let y = s + 1 in (Counter y, y*x)
hit (Mixer s) x = let y = (s + x) `xor` shiftR s 7 in (Mixer y, shiftR y 1)

run :: Word32 -> Int -> Word32
run seed steps = runST $ do
    let initial = take 1024 (rolls seed)
    shapes <- V.thaw (V.fromList (map make initial))
    let strike i x = do
            shape <- M.read shapes i
            let (updated, value) = hit shape x
            M.write shapes i $! updated
            pure value
        loop 0 x = pure x
        loop n !x = do
            value <- strike (fromIntegral (shiftR x 12 .&. 1023)) x
            loop (n-1) (next x `xor` value)
        finish !x i = (x * 33 +) <$> strike i 1
    final <- loop steps (last initial)
    foldM finish final [0 .. 1023]
