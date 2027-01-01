module Squeeze (run) where

import Data.Bits
import Data.ByteString (ByteString)
import Data.ByteString qualified as B
import Data.Map.Strict qualified as M
import Data.Vector.Unboxed qualified as U
import Data.Word
import Kit

data Tree = Leaf Word8 | Fork Tree Tree

-- The second part of the key breaks ties in creation order.
plant :: ByteString -> Tree
plant raw = join 256 leaves
  where
    counts = B.foldl' (\m b -> M.insertWith (+) b (1 :: Int) m) M.empty raw
    leaves = M.fromList [((n, fromIntegral b :: Int), Leaf b) | (b,n) <- M.toList counts]
    join index queue
        | M.null rest = a
        | otherwise = join (index+1) (M.insert (n+m, index) (Fork a b) others)
      where
        (((n,_), a), rest) = M.deleteFindMin queue
        (((m,_), b), others) = M.deleteFindMin rest

type Codes = U.Vector (Word32, Int)

codes :: Tree -> Codes
codes tree = U.replicate 256 (0,0) U.// walk tree 0 0
  where
    walk (Leaf b) bits size = [(fromIntegral b, (bits, size))]
    walk (Fork l r) bits size =
        walk l (2*bits) (size+1) ++ walk r (2*bits+1) (size+1)

pack :: Codes -> ByteString -> (ByteString, Int)
pack table raw = (B.pack (emit 0 0 (B.unpack raw)), total)
  where
    code b = table U.! fromIntegral b
    total = B.foldl' (\n b -> n + snd (code b)) 0 raw
    emit !bits held xs
        | held >= 8 = let left = held-8 in fromIntegral (shiftR bits left) : emit bits left xs
    emit bits held (b:bs) = let (value, size) = code b
                            in emit (shiftL bits size .|. value) (held+size) bs
    emit bits held [] = [fromIntegral (shiftL bits (8-held)) | held > 0]

unpack :: Tree -> ByteString -> Int -> ByteString
unpack tree packed total = B.unfoldr readByte 0
  where
    readByte i | i >= total = Nothing
               | otherwise = descend tree i
    descend (Leaf b) i = Just (b, i)
    descend (Fork l r) i = descend (if bitSet then r else l) (i+1)
      where bitSet = testBit (B.index packed (i `div` 8)) (7 - i `mod` 8)

run :: Word32 -> Int -> Word32
run seed n = if unpack tree packed total == raw then fnv packed `xor` fromIntegral total else 0
  where
    raw = fst (B.unfoldrN n sample seed)
    sample x = let a = next x; b = next a in Just (fromIntegral (shiftR (a .&. b) 28), b)
    tree = plant raw
    (packed, total) = pack (codes tree) raw
