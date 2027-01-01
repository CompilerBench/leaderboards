module Snapshots (run) where

import Data.Bits (shiftR)
import Data.List (scanl')
import Data.Vector qualified as V
import Data.Word
import Kit

data Tree = Empty | Node !Word32 !Tree !Tree

insert :: Tree -> Word32 -> Tree
insert Empty key = Node key Empty Empty
insert node@(Node k l r) key = case compare key k of
    LT -> Node k (insert l key) r
    GT -> Node k l (insert r key)
    EQ -> node

search :: Tree -> Word32 -> Word32
search tree key = walk 0 tree
  where
    walk prev Empty = prev
    walk prev (Node k l r)
        | prev == key = prev
        | key < k = walk k l
        | otherwise = walk k r

run :: Word32 -> Int -> Word32
run seed n = foldHash (queries n rest)
  where
    (keys, rest) = splitAt n (rolls seed)
    versions = V.fromList (tail (scanl' insert Empty (map (`shiftR` 12) keys)))
    queries count (x:y:xs) | count > 0 =
        search (versions V.! (fromIntegral x `mod` n)) (shiftR y 12) : queries (count-1) xs
    queries _ _ = []
