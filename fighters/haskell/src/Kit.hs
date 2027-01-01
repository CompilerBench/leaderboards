module Kit where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (State, state)
import Data.Bits
import Data.ByteString (ByteString)
import Data.ByteString.Char8 qualified as C
import Data.ByteString qualified as B
import Data.List (foldl')
import Data.Word

next :: Word32 -> Word32
next x = x * 1664525 + 1013904223

rolls :: Word32 -> [Word32]
rolls = tail . iterate next

type Dice = State Word32

roll :: Dice Word32
roll = state $ \x -> let y = next x in (y, y)

high :: Int -> Dice Int
high bits = (\x -> fromIntegral (shiftR x (32 - bits))) <$> roll

word :: Dice String
word = do
    n <- high 2
    replicateM (3 + n) $ (\i -> "abcdefghijklmnop" !! (i .&. 15)) <$> high 8

bytes :: Word32 -> Int -> ByteString
bytes seed n = fst $ B.unfoldrN n step seed
  where
    step x = let y = next x in Just (fromIntegral (shiftR y 24), y)

fnv :: ByteString -> Word32
fnv = B.foldl' (\h b -> (h `xor` fromIntegral b) * 16777619) 2166136261

hashText :: String -> Word32
hashText = fnv . C.pack

combine :: Word32 -> Word32 -> Word32
combine total x = total * 31 + x

foldHash :: Foldable f => f Word32 -> Word32
foldHash = foldl' combine 0
