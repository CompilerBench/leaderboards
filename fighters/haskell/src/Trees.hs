module Trees (run) where

import Data.Bits (xor)
import Data.List (foldl')
import Data.Word
import Kit

data Tree = Leaf !Word32 | Node !Word32 !Tree !Tree

plant :: Int -> Word32 -> Tree
plant 0 x = Leaf x
plant depth x = Node x (plant (depth-1) y) (plant (depth-1) (y+1))
  where y = next x

checksum :: Tree -> Word32
checksum (Leaf x) = x
checksum (Node x left right) = (checksum left * 31 `xor` checksum right) + x

run :: Word32 -> Int -> Int -> Word32
run seed depth rounds = kept `seq` (total `xor` checksum kept)
  where
    kept = plant depth seed
    total = foldl' (\acc i -> acc * 33 + checksum (plant depth (seed + fromIntegral i))) 0 [0 .. rounds-1]
